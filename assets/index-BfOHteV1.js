var Jm=Object.defineProperty;var Wm=(l,o,u)=>o in l?Jm(l,o,{enumerable:!0,configurable:!0,writable:!0,value:u}):l[o]=u;var wt=(l,o,u)=>Wm(l,typeof o!="symbol"?o+"":o,u);import{r as y,d as s,R as la,m as Oh,f as Fm}from"./styled-components-BRctb06-.js";import{r as Pm,a as Im}from"./react-vendor-9sitkZcQ.js";import{T as Ch,D as Sc,a as Uh,V as _r,p as Bt,b as lc,g as Ca,S as Uc,B as eg,c as tg,l as st,r as ag,d as ng,e as lg,I as Nc,f as ic,h as ig,i as Pl,j as Wp,k as rg,m as og,n as ug,A as cg,s as sg,o as fg,q as dg,t as pg}from"./utils-uTe7w_Gy.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const h of d)if(h.type==="childList")for(const g of h.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&c(g)}).observe(document,{childList:!0,subtree:!0});function u(d){const h={};return d.integrity&&(h.integrity=d.integrity),d.referrerPolicy&&(h.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?h.credentials="include":d.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(d){if(d.ep)return;d.ep=!0;const h=u(d);fetch(d.href,h)}})();var rc={exports:{}},Il={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function hg(){if(Fp)return Il;Fp=1;var l=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function u(c,d,h){var g=null;if(h!==void 0&&(g=""+h),d.key!==void 0&&(g=""+d.key),"key"in d){h={};for(var v in d)v!=="key"&&(h[v]=d[v])}else h=d;return d=h.ref,{$$typeof:l,type:c,key:g,ref:d!==void 0?d:null,props:h}}return Il.Fragment=o,Il.jsx=u,Il.jsxs=u,Il}var Pp;function xg(){return Pp||(Pp=1,rc.exports=hg()),rc.exports}var p=xg(),oc={exports:{}},ei={},uc={exports:{}},cc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function mg(){return Ip||(Ip=1,(function(l){function o(R,q){var G=R.length;R.push(q);e:for(;0<G;){var I=G-1>>>1,se=R[I];if(0<d(se,q))R[I]=q,R[G]=se,G=I;else break e}}function u(R){return R.length===0?null:R[0]}function c(R){if(R.length===0)return null;var q=R[0],G=R.pop();if(G!==q){R[0]=G;e:for(var I=0,se=R.length,Oe=se>>>1;I<Oe;){var we=2*(I+1)-1,de=R[we],ie=we+1,Ve=R[ie];if(0>d(de,G))ie<se&&0>d(Ve,de)?(R[I]=Ve,R[ie]=G,I=ie):(R[I]=de,R[we]=G,I=we);else if(ie<se&&0>d(Ve,G))R[I]=Ve,R[ie]=G,I=ie;else break e}}return q}function d(R,q){var G=R.sortIndex-q.sortIndex;return G!==0?G:R.id-q.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;l.unstable_now=function(){return h.now()}}else{var g=Date,v=g.now();l.unstable_now=function(){return g.now()-v}}var w=[],m=[],b=1,E=null,A=3,O=!1,U=!1,$=!1,C=!1,_=typeof setTimeout=="function"?setTimeout:null,H=typeof clearTimeout=="function"?clearTimeout:null,Y=typeof setImmediate<"u"?setImmediate:null;function V(R){for(var q=u(m);q!==null;){if(q.callback===null)c(m);else if(q.startTime<=R)c(m),q.sortIndex=q.expirationTime,o(w,q);else break;q=u(m)}}function P(R){if($=!1,V(R),!U)if(u(w)!==null)U=!0,xe||(xe=!0,ve());else{var q=u(m);q!==null&&et(P,q.startTime-R)}}var xe=!1,ce=-1,W=5,F=-1;function re(){return C?!0:!(l.unstable_now()-F<W)}function Me(){if(C=!1,xe){var R=l.unstable_now();F=R;var q=!0;try{e:{U=!1,$&&($=!1,H(ce),ce=-1),O=!0;var G=A;try{t:{for(V(R),E=u(w);E!==null&&!(E.expirationTime>R&&re());){var I=E.callback;if(typeof I=="function"){E.callback=null,A=E.priorityLevel;var se=I(E.expirationTime<=R);if(R=l.unstable_now(),typeof se=="function"){E.callback=se,V(R),q=!0;break t}E===u(w)&&c(w),V(R)}else c(w);E=u(w)}if(E!==null)q=!0;else{var Oe=u(m);Oe!==null&&et(P,Oe.startTime-R),q=!1}}break e}finally{E=null,A=G,O=!1}q=void 0}}finally{q?ve():xe=!1}}}var ve;if(typeof Y=="function")ve=function(){Y(Me)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,At=ft.port2;ft.port1.onmessage=Me,ve=function(){At.postMessage(null)}}else ve=function(){_(Me,0)};function et(R,q){ce=_(function(){R(l.unstable_now())},q)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(R){R.callback=null},l.unstable_forceFrameRate=function(R){0>R||125<R||(W=0<R?Math.floor(1e3/R):5)},l.unstable_getCurrentPriorityLevel=function(){return A},l.unstable_next=function(R){switch(A){case 1:case 2:case 3:var q=3;break;default:q=A}var G=A;A=q;try{return R()}finally{A=G}},l.unstable_requestPaint=function(){C=!0},l.unstable_runWithPriority=function(R,q){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var G=A;A=R;try{return q()}finally{A=G}},l.unstable_scheduleCallback=function(R,q,G){var I=l.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?I+G:I):G=I,R){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=G+se,R={id:b++,callback:q,priorityLevel:R,startTime:G,expirationTime:se,sortIndex:-1},G>I?(R.sortIndex=G,o(m,R),u(w)===null&&R===u(m)&&($?(H(ce),ce=-1):$=!0,et(P,G-I))):(R.sortIndex=se,o(w,R),U||O||(U=!0,xe||(xe=!0,ve()))),R},l.unstable_shouldYield=re,l.unstable_wrapCallback=function(R){var q=A;return function(){var G=A;A=q;try{return R.apply(this,arguments)}finally{A=G}}}})(cc)),cc}var eh;function gg(){return eh||(eh=1,uc.exports=mg()),uc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var th;function bg(){if(th)return ei;th=1;var l=gg(),o=Pm(),u=Im();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(h(e)!==e)throw Error(c(188))}function w(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var r=i.alternate;if(r===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===a)return v(i),e;if(r===n)return v(i),t;r=r.sibling}throw Error(c(188))}if(a.return!==n.return)a=i,n=r;else{for(var f=!1,x=i.child;x;){if(x===a){f=!0,a=i,n=r;break}if(x===n){f=!0,n=i,a=r;break}x=x.sibling}if(!f){for(x=r.child;x;){if(x===a){f=!0,a=r,n=i;break}if(x===n){f=!0,n=r,a=i;break}x=x.sibling}if(!f)throw Error(c(189))}}if(a.alternate!==n)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var b=Object.assign,E=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),O=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),_=Symbol.for("react.provider"),H=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),xe=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),re=Symbol.for("react.memo_cache_sentinel"),Me=Symbol.iterator;function ve(e){return e===null||typeof e!="object"?null:(e=Me&&e[Me]||e["@@iterator"],typeof e=="function"?e:null)}var ft=Symbol.for("react.client.reference");function At(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ft?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case U:return"Fragment";case C:return"Profiler";case $:return"StrictMode";case P:return"Suspense";case xe:return"SuspenseList";case F:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case O:return"Portal";case Y:return(e.displayName||"Context")+".Provider";case H:return(e._context.displayName||"Context")+".Consumer";case V:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ce:return t=e.displayName||null,t!==null?t:At(e.type)||"Memo";case W:t=e._payload,e=e._init;try{return At(e(t))}catch{}}return null}var et=Array.isArray,R=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G={pending:!1,data:null,method:null,action:null},I=[],se=-1;function Oe(e){return{current:e}}function we(e){0>se||(e.current=I[se],I[se]=null,se--)}function de(e,t){se++,I[se]=e.current,e.current=t}var ie=Oe(null),Ve=Oe(null),oa=Oe(null),ci=Oe(null);function si(e,t){switch(de(oa,t),de(Ve,e),de(ie,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ep(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ep(t),e=jp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}we(ie),de(ie,e)}function nn(){we(ie),we(Ve),we(oa)}function Yr(e){e.memoizedState!==null&&de(ci,e);var t=ie.current,a=jp(t,e.type);t!==a&&(de(Ve,e),de(ie,a))}function fi(e){Ve.current===e&&(we(ie),we(Ve)),ci.current===e&&(we(ci),Vl._currentValue=G)}var Gr=Object.prototype.hasOwnProperty,Xr=l.unstable_scheduleCallback,Qr=l.unstable_cancelCallback,A0=l.unstable_shouldYield,k0=l.unstable_requestPaint,kt=l.unstable_now,M0=l.unstable_getCurrentPriorityLevel,ns=l.unstable_ImmediatePriority,ls=l.unstable_UserBlockingPriority,di=l.unstable_NormalPriority,D0=l.unstable_LowPriority,is=l.unstable_IdlePriority,R0=l.log,O0=l.unstable_setDisableYieldValue,tl=null,tt=null;function ua(e){if(typeof R0=="function"&&O0(e),tt&&typeof tt.setStrictMode=="function")try{tt.setStrictMode(tl,e)}catch{}}var at=Math.clz32?Math.clz32:N0,C0=Math.log,U0=Math.LN2;function N0(e){return e>>>=0,e===0?32:31-(C0(e)/U0|0)|0}var pi=256,hi=4194304;function Na(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function xi(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,r=e.suspendedLanes,f=e.pingedLanes;e=e.warmLanes;var x=n&134217727;return x!==0?(n=x&~r,n!==0?i=Na(n):(f&=x,f!==0?i=Na(f):a||(a=x&~e,a!==0&&(i=Na(a))))):(x=n&~r,x!==0?i=Na(x):f!==0?i=Na(f):a||(a=n&~e,a!==0&&(i=Na(a)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:i}function al(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function B0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rs(){var e=pi;return pi<<=1,(pi&4194048)===0&&(pi=256),e}function os(){var e=hi;return hi<<=1,(hi&62914560)===0&&(hi=4194304),e}function Zr(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function nl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _0(e,t,a,n,i,r){var f=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var x=e.entanglements,S=e.expirationTimes,k=e.hiddenUpdates;for(a=f&~a;0<a;){var N=31-at(a),L=1<<N;x[N]=0,S[N]=-1;var M=k[N];if(M!==null)for(k[N]=null,N=0;N<M.length;N++){var D=M[N];D!==null&&(D.lane&=-536870913)}a&=~L}n!==0&&us(e,n,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(f&~t))}function us(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-at(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&4194090}function cs(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-at(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function Vr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Kr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ss(){var e=q.p;return e!==0?e:(e=window.event,e===void 0?32:Xp(e.type))}function L0(e,t){var a=q.p;try{return q.p=e,t()}finally{q.p=a}}var ca=Math.random().toString(36).slice(2),Xe="__reactFiber$"+ca,Je="__reactProps$"+ca,ln="__reactContainer$"+ca,Jr="__reactEvents$"+ca,$0="__reactListeners$"+ca,H0="__reactHandles$"+ca,fs="__reactResources$"+ca,ll="__reactMarker$"+ca;function Wr(e){delete e[Xe],delete e[Je],delete e[Jr],delete e[$0],delete e[H0]}function rn(e){var t=e[Xe];if(t)return t;for(var a=e.parentNode;a;){if(t=a[ln]||a[Xe]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Mp(e);e!==null;){if(a=e[Xe])return a;e=Mp(e)}return t}e=a,a=e.parentNode}return null}function on(e){if(e=e[Xe]||e[ln]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function il(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function un(e){var t=e[fs];return t||(t=e[fs]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function _e(e){e[ll]=!0}var ds=new Set,ps={};function Ba(e,t){cn(e,t),cn(e+"Capture",t)}function cn(e,t){for(ps[e]=t,e=0;e<t.length;e++)ds.add(t[e])}var q0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hs={},xs={};function Y0(e){return Gr.call(xs,e)?!0:Gr.call(hs,e)?!1:q0.test(e)?xs[e]=!0:(hs[e]=!0,!1)}function mi(e,t,a){if(Y0(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function gi(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function qt(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}var Fr,ms;function sn(e){if(Fr===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Fr=t&&t[1]||"",ms=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Fr+e+ms}var Pr=!1;function Ir(e,t){if(!e||Pr)return"";Pr=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(D){var M=D}Reflect.construct(e,[],L)}else{try{L.call()}catch(D){M=D}e.call(L.prototype)}}else{try{throw Error()}catch(D){M=D}(L=e())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(D){if(D&&M&&typeof D.stack=="string")return[D.stack,M.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),f=r[0],x=r[1];if(f&&x){var S=f.split(`
`),k=x.split(`
`);for(i=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;i<k.length&&!k[i].includes("DetermineComponentFrameRoot");)i++;if(n===S.length||i===k.length)for(n=S.length-1,i=k.length-1;1<=n&&0<=i&&S[n]!==k[i];)i--;for(;1<=n&&0<=i;n--,i--)if(S[n]!==k[i]){if(n!==1||i!==1)do if(n--,i--,0>i||S[n]!==k[i]){var N=`
`+S[n].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=n&&0<=i);break}}}finally{Pr=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?sn(a):""}function G0(e){switch(e.tag){case 26:case 27:case 5:return sn(e.type);case 16:return sn("Lazy");case 13:return sn("Suspense");case 19:return sn("SuspenseList");case 0:case 15:return Ir(e.type,!1);case 11:return Ir(e.type.render,!1);case 1:return Ir(e.type,!0);case 31:return sn("Activity");default:return""}}function gs(e){try{var t="";do t+=G0(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function dt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function bs(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function X0(e){var t=bs(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(f){n=""+f,r.call(this,f)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(f){n=""+f},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function bi(e){e._valueTracker||(e._valueTracker=X0(e))}function ys(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=bs(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function yi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Q0=/[\n"\\]/g;function pt(e){return e.replace(Q0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function eo(e,t,a,n,i,r,f,x){e.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.type=f:e.removeAttribute("type"),t!=null?f==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+dt(t)):e.value!==""+dt(t)&&(e.value=""+dt(t)):f!=="submit"&&f!=="reset"||e.removeAttribute("value"),t!=null?to(e,f,dt(t)):a!=null?to(e,f,dt(a)):n!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.name=""+dt(x):e.removeAttribute("name")}function vs(e,t,a,n,i,r,f,x){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null))return;a=a!=null?""+dt(a):"",t=t!=null?""+dt(t):a,x||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=x?e.checked:!!n,e.defaultChecked=!!n,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.name=f)}function to(e,t,a){t==="number"&&yi(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function fn(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+dt(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ws(e,t,a){if(t!=null&&(t=""+dt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+dt(a):""}function Ss(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(c(92));if(et(n)){if(1<n.length)throw Error(c(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=dt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n)}function dn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Z0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zs(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Z0.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Es(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&zs(e,i,n)}else for(var r in t)t.hasOwnProperty(r)&&zs(e,r,t[r])}function ao(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var V0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),K0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vi(e){return K0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var no=null;function lo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pn=null,hn=null;function js(e){var t=on(e);if(t&&(e=t.stateNode)){var a=e[Je]||null;e:switch(e=t.stateNode,t.type){case"input":if(eo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[Je]||null;if(!i)throw Error(c(90));eo(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&ys(n)}break e;case"textarea":ws(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&fn(e,!!a.multiple,t,!1)}}}var io=!1;function Ts(e,t,a){if(io)return e(t,a);io=!0;try{var n=e(t);return n}finally{if(io=!1,(pn!==null||hn!==null)&&(ir(),pn&&(t=pn,e=hn,hn=pn=null,js(t),e)))for(t=0;t<e.length;t++)js(e[t])}}function rl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Je]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var Yt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ro=!1;if(Yt)try{var ol={};Object.defineProperty(ol,"passive",{get:function(){ro=!0}}),window.addEventListener("test",ol,ol),window.removeEventListener("test",ol,ol)}catch{ro=!1}var sa=null,oo=null,wi=null;function As(){if(wi)return wi;var e,t=oo,a=t.length,n,i="value"in sa?sa.value:sa.textContent,r=i.length;for(e=0;e<a&&t[e]===i[e];e++);var f=a-e;for(n=1;n<=f&&t[a-n]===i[r-n];n++);return wi=i.slice(e,1<n?1-n:void 0)}function Si(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zi(){return!0}function ks(){return!1}function We(e){function t(a,n,i,r,f){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=r,this.target=f,this.currentTarget=null;for(var x in e)e.hasOwnProperty(x)&&(a=e[x],this[x]=a?a(r):r[x]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?zi:ks,this.isPropagationStopped=ks,this}return b(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zi)},persist:function(){},isPersistent:zi}),t}var _a={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ei=We(_a),ul=b({},_a,{view:0,detail:0}),J0=We(ul),uo,co,cl,ji=b({},ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cl&&(cl&&e.type==="mousemove"?(uo=e.screenX-cl.screenX,co=e.screenY-cl.screenY):co=uo=0,cl=e),uo)},movementY:function(e){return"movementY"in e?e.movementY:co}}),Ms=We(ji),W0=b({},ji,{dataTransfer:0}),F0=We(W0),P0=b({},ul,{relatedTarget:0}),so=We(P0),I0=b({},_a,{animationName:0,elapsedTime:0,pseudoElement:0}),ex=We(I0),tx=b({},_a,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ax=We(tx),nx=b({},_a,{data:0}),Ds=We(nx),lx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ix={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ox(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rx[e])?!!t[e]:!1}function fo(){return ox}var ux=b({},ul,{key:function(e){if(e.key){var t=lx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ix[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fo,charCode:function(e){return e.type==="keypress"?Si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cx=We(ux),sx=b({},ji,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rs=We(sx),fx=b({},ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fo}),dx=We(fx),px=b({},_a,{propertyName:0,elapsedTime:0,pseudoElement:0}),hx=We(px),xx=b({},ji,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mx=We(xx),gx=b({},_a,{newState:0,oldState:0}),bx=We(gx),yx=[9,13,27,32],po=Yt&&"CompositionEvent"in window,sl=null;Yt&&"documentMode"in document&&(sl=document.documentMode);var vx=Yt&&"TextEvent"in window&&!sl,Os=Yt&&(!po||sl&&8<sl&&11>=sl),Cs=" ",Us=!1;function Ns(e,t){switch(e){case"keyup":return yx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var xn=!1;function wx(e,t){switch(e){case"compositionend":return Bs(t);case"keypress":return t.which!==32?null:(Us=!0,Cs);case"textInput":return e=t.data,e===Cs&&Us?null:e;default:return null}}function Sx(e,t){if(xn)return e==="compositionend"||!po&&Ns(e,t)?(e=As(),wi=oo=sa=null,xn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Os&&t.locale!=="ko"?null:t.data;default:return null}}var zx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _s(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zx[e.type]:t==="textarea"}function Ls(e,t,a,n){pn?hn?hn.push(n):hn=[n]:pn=n,t=fr(t,"onChange"),0<t.length&&(a=new Ei("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var fl=null,dl=null;function Ex(e){yp(e,0)}function Ti(e){var t=il(e);if(ys(t))return e}function $s(e,t){if(e==="change")return t}var Hs=!1;if(Yt){var ho;if(Yt){var xo="oninput"in document;if(!xo){var qs=document.createElement("div");qs.setAttribute("oninput","return;"),xo=typeof qs.oninput=="function"}ho=xo}else ho=!1;Hs=ho&&(!document.documentMode||9<document.documentMode)}function Ys(){fl&&(fl.detachEvent("onpropertychange",Gs),dl=fl=null)}function Gs(e){if(e.propertyName==="value"&&Ti(dl)){var t=[];Ls(t,dl,e,lo(e)),Ts(Ex,t)}}function jx(e,t,a){e==="focusin"?(Ys(),fl=t,dl=a,fl.attachEvent("onpropertychange",Gs)):e==="focusout"&&Ys()}function Tx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ti(dl)}function Ax(e,t){if(e==="click")return Ti(t)}function kx(e,t){if(e==="input"||e==="change")return Ti(t)}function Mx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var nt=typeof Object.is=="function"?Object.is:Mx;function pl(e,t){if(nt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Gr.call(t,i)||!nt(e[i],t[i]))return!1}return!0}function Xs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qs(e,t){var a=Xs(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Xs(a)}}function Zs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Zs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Vs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=yi(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=yi(e.document)}return t}function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Dx=Yt&&"documentMode"in document&&11>=document.documentMode,mn=null,go=null,hl=null,bo=!1;function Ks(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bo||mn==null||mn!==yi(n)||(n=mn,"selectionStart"in n&&mo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),hl&&pl(hl,n)||(hl=n,n=fr(go,"onSelect"),0<n.length&&(t=new Ei("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=mn)))}function La(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var gn={animationend:La("Animation","AnimationEnd"),animationiteration:La("Animation","AnimationIteration"),animationstart:La("Animation","AnimationStart"),transitionrun:La("Transition","TransitionRun"),transitionstart:La("Transition","TransitionStart"),transitioncancel:La("Transition","TransitionCancel"),transitionend:La("Transition","TransitionEnd")},yo={},Js={};Yt&&(Js=document.createElement("div").style,"AnimationEvent"in window||(delete gn.animationend.animation,delete gn.animationiteration.animation,delete gn.animationstart.animation),"TransitionEvent"in window||delete gn.transitionend.transition);function $a(e){if(yo[e])return yo[e];if(!gn[e])return e;var t=gn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Js)return yo[e]=t[a];return e}var Ws=$a("animationend"),Fs=$a("animationiteration"),Ps=$a("animationstart"),Rx=$a("transitionrun"),Ox=$a("transitionstart"),Cx=$a("transitioncancel"),Is=$a("transitionend"),ef=new Map,vo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");vo.push("scrollEnd");function St(e,t){ef.set(e,t),Ba(t,[e])}var tf=new WeakMap;function ht(e,t){if(typeof e=="object"&&e!==null){var a=tf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:gs(t)},tf.set(e,t),t)}return{value:e,source:t,stack:gs(t)}}var xt=[],bn=0,wo=0;function Ai(){for(var e=bn,t=wo=bn=0;t<e;){var a=xt[t];xt[t++]=null;var n=xt[t];xt[t++]=null;var i=xt[t];xt[t++]=null;var r=xt[t];if(xt[t++]=null,n!==null&&i!==null){var f=n.pending;f===null?i.next=i:(i.next=f.next,f.next=i),n.pending=i}r!==0&&af(a,i,r)}}function ki(e,t,a,n){xt[bn++]=e,xt[bn++]=t,xt[bn++]=a,xt[bn++]=n,wo|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function So(e,t,a,n){return ki(e,t,a,n),Mi(e)}function yn(e,t){return ki(e,null,null,t),Mi(e)}function af(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-at(a),e=r.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),r):null}function Mi(e){if(50<$l)throw $l=0,ku=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var vn={};function Ux(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lt(e,t,a,n){return new Ux(e,t,a,n)}function zo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gt(e,t){var a=e.alternate;return a===null?(a=lt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function nf(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Di(e,t,a,n,i,r){var f=0;if(n=e,typeof e=="function")zo(e)&&(f=1);else if(typeof e=="string")f=Bm(e,a,ie.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case F:return e=lt(31,a,t,i),e.elementType=F,e.lanes=r,e;case U:return Ha(a.children,i,r,t);case $:f=8,i|=24;break;case C:return e=lt(12,a,t,i|2),e.elementType=C,e.lanes=r,e;case P:return e=lt(13,a,t,i),e.elementType=P,e.lanes=r,e;case xe:return e=lt(19,a,t,i),e.elementType=xe,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case _:case Y:f=10;break e;case H:f=9;break e;case V:f=11;break e;case ce:f=14;break e;case W:f=16,n=null;break e}f=29,a=Error(c(130,e===null?"null":typeof e,"")),n=null}return t=lt(f,a,t,i),t.elementType=e,t.type=n,t.lanes=r,t}function Ha(e,t,a,n){return e=lt(7,e,n,t),e.lanes=a,e}function Eo(e,t,a){return e=lt(6,e,null,t),e.lanes=a,e}function jo(e,t,a){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var wn=[],Sn=0,Ri=null,Oi=0,mt=[],gt=0,qa=null,Xt=1,Qt="";function Ya(e,t){wn[Sn++]=Oi,wn[Sn++]=Ri,Ri=e,Oi=t}function lf(e,t,a){mt[gt++]=Xt,mt[gt++]=Qt,mt[gt++]=qa,qa=e;var n=Xt;e=Qt;var i=32-at(n)-1;n&=~(1<<i),a+=1;var r=32-at(t)+i;if(30<r){var f=i-i%5;r=(n&(1<<f)-1).toString(32),n>>=f,i-=f,Xt=1<<32-at(t)+i|a<<i|n,Qt=r+e}else Xt=1<<r|a<<i|n,Qt=e}function To(e){e.return!==null&&(Ya(e,1),lf(e,1,0))}function Ao(e){for(;e===Ri;)Ri=wn[--Sn],wn[Sn]=null,Oi=wn[--Sn],wn[Sn]=null;for(;e===qa;)qa=mt[--gt],mt[gt]=null,Qt=mt[--gt],mt[gt]=null,Xt=mt[--gt],mt[gt]=null}var Ke=null,Ae=null,fe=!1,Ga=null,Mt=!1,ko=Error(c(519));function Xa(e){var t=Error(c(418,""));throw gl(ht(t,e)),ko}function rf(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[Xe]=e,t[Je]=n,a){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(a=0;a<ql.length;a++)le(ql[a],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),vs(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),bi(t);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),Ss(t,n.value,n.defaultValue,n.children),bi(t)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||zp(t.textContent,a)?(n.popover!=null&&(le("beforetoggle",t),le("toggle",t)),n.onScroll!=null&&le("scroll",t),n.onScrollEnd!=null&&le("scrollend",t),n.onClick!=null&&(t.onclick=dr),t=!0):t=!1,t||Xa(e)}function of(e){for(Ke=e.return;Ke;)switch(Ke.tag){case 5:case 13:Mt=!1;return;case 27:case 3:Mt=!0;return;default:Ke=Ke.return}}function xl(e){if(e!==Ke)return!1;if(!fe)return of(e),fe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Xu(e.type,e.memoizedProps)),a=!a),a&&Ae&&Xa(e),of(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){Ae=Et(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}Ae=null}}else t===27?(t=Ae,Ta(e.type)?(e=Ku,Ku=null,Ae=e):Ae=t):Ae=Ke?Et(e.stateNode.nextSibling):null;return!0}function ml(){Ae=Ke=null,fe=!1}function uf(){var e=Ga;return e!==null&&(Ie===null?Ie=e:Ie.push.apply(Ie,e),Ga=null),e}function gl(e){Ga===null?Ga=[e]:Ga.push(e)}var Mo=Oe(null),Qa=null,Zt=null;function fa(e,t,a){de(Mo,t._currentValue),t._currentValue=a}function Vt(e){e._currentValue=Mo.current,we(Mo)}function Do(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Ro(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var f=i.child;r=r.firstContext;e:for(;r!==null;){var x=r;r=i;for(var S=0;S<t.length;S++)if(x.context===t[S]){r.lanes|=a,x=r.alternate,x!==null&&(x.lanes|=a),Do(r.return,a,e),n||(f=null);break e}r=x.next}}else if(i.tag===18){if(f=i.return,f===null)throw Error(c(341));f.lanes|=a,r=f.alternate,r!==null&&(r.lanes|=a),Do(f,a,e),f=null}else f=i.child;if(f!==null)f.return=i;else for(f=i;f!==null;){if(f===e){f=null;break}if(i=f.sibling,i!==null){i.return=f.return,f=i;break}f=f.return}i=f}}function bl(e,t,a,n){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var f=i.alternate;if(f===null)throw Error(c(387));if(f=f.memoizedProps,f!==null){var x=i.type;nt(i.pendingProps.value,f.value)||(e!==null?e.push(x):e=[x])}}else if(i===ci.current){if(f=i.alternate,f===null)throw Error(c(387));f.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Vl):e=[Vl])}i=i.return}e!==null&&Ro(t,e,a,n),t.flags|=262144}function Ci(e){for(e=e.firstContext;e!==null;){if(!nt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Za(e){Qa=e,Zt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qe(e){return cf(Qa,e)}function Ui(e,t){return Qa===null&&Za(e),cf(e,t)}function cf(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Zt===null){if(e===null)throw Error(c(308));Zt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Zt=Zt.next=t;return a}var Nx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Bx=l.unstable_scheduleCallback,_x=l.unstable_NormalPriority,Ne={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Oo(){return{controller:new Nx,data:new Map,refCount:0}}function yl(e){e.refCount--,e.refCount===0&&Bx(_x,function(){e.controller.abort()})}var vl=null,Co=0,zn=0,En=null;function Lx(e,t){if(vl===null){var a=vl=[];Co=0,zn=Nu(),En={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Co++,t.then(sf,sf),t}function sf(){if(--Co===0&&vl!==null){En!==null&&(En.status="fulfilled");var e=vl;vl=null,zn=0,En=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function $x(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var ff=R.S;R.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Lx(e,t),ff!==null&&ff(e,t)};var Va=Oe(null);function Uo(){var e=Va.current;return e!==null?e:Se.pooledCache}function Ni(e,t){t===null?de(Va,Va.current):de(Va,t.pool)}function df(){var e=Uo();return e===null?null:{parent:Ne._currentValue,pool:e}}var wl=Error(c(460)),pf=Error(c(474)),Bi=Error(c(542)),No={then:function(){}};function hf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function _i(){}function xf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(_i,_i),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gf(e),e;default:if(typeof t.status=="string")t.then(_i,_i);else{if(e=Se,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gf(e),e}throw Sl=t,wl}}var Sl=null;function mf(){if(Sl===null)throw Error(c(459));var e=Sl;return Sl=null,e}function gf(e){if(e===wl||e===Bi)throw Error(c(483))}var da=!1;function Bo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ha(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(pe&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=Mi(e),af(e,null,a),t}return ki(e,n,t,a),Mi(e)}function zl(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,cs(e,a)}}function Lo(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var f={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?i=r=f:r=r.next=f,a=a.next}while(a!==null);r===null?i=r=t:r=r.next=t}else i=r=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var $o=!1;function El(){if($o){var e=En;if(e!==null)throw e}}function jl(e,t,a,n){$o=!1;var i=e.updateQueue;da=!1;var r=i.firstBaseUpdate,f=i.lastBaseUpdate,x=i.shared.pending;if(x!==null){i.shared.pending=null;var S=x,k=S.next;S.next=null,f===null?r=k:f.next=k,f=S;var N=e.alternate;N!==null&&(N=N.updateQueue,x=N.lastBaseUpdate,x!==f&&(x===null?N.firstBaseUpdate=k:x.next=k,N.lastBaseUpdate=S))}if(r!==null){var L=i.baseState;f=0,N=k=S=null,x=r;do{var M=x.lane&-536870913,D=M!==x.lane;if(D?(oe&M)===M:(n&M)===M){M!==0&&M===zn&&($o=!0),N!==null&&(N=N.next={lane:0,tag:x.tag,payload:x.payload,callback:null,next:null});e:{var J=e,Z=x;M=t;var be=a;switch(Z.tag){case 1:if(J=Z.payload,typeof J=="function"){L=J.call(be,L,M);break e}L=J;break e;case 3:J.flags=J.flags&-65537|128;case 0:if(J=Z.payload,M=typeof J=="function"?J.call(be,L,M):J,M==null)break e;L=b({},L,M);break e;case 2:da=!0}}M=x.callback,M!==null&&(e.flags|=64,D&&(e.flags|=8192),D=i.callbacks,D===null?i.callbacks=[M]:D.push(M))}else D={lane:M,tag:x.tag,payload:x.payload,callback:x.callback,next:null},N===null?(k=N=D,S=L):N=N.next=D,f|=M;if(x=x.next,x===null){if(x=i.shared.pending,x===null)break;D=x,x=D.next,D.next=null,i.lastBaseUpdate=D,i.shared.pending=null}}while(!0);N===null&&(S=L),i.baseState=S,i.firstBaseUpdate=k,i.lastBaseUpdate=N,r===null&&(i.shared.lanes=0),Sa|=f,e.lanes=f,e.memoizedState=L}}function bf(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function yf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)bf(a[e],t)}var jn=Oe(null),Li=Oe(0);function vf(e,t){e=ea,de(Li,e),de(jn,t),ea=e|t.baseLanes}function Ho(){de(Li,ea),de(jn,jn.current)}function qo(){ea=Li.current,we(jn),we(Li)}var xa=0,ee=null,me=null,Ce=null,$i=!1,Tn=!1,Ka=!1,Hi=0,Tl=0,An=null,Hx=0;function De(){throw Error(c(321))}function Yo(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!nt(e[a],t[a]))return!1;return!0}function Go(e,t,a,n,i,r){return xa=r,ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?nd:ld,Ka=!1,r=a(n,i),Ka=!1,Tn&&(r=Sf(t,a,n,i)),wf(e),r}function wf(e){R.H=Zi;var t=me!==null&&me.next!==null;if(xa=0,Ce=me=ee=null,$i=!1,Tl=0,An=null,t)throw Error(c(300));e===null||Le||(e=e.dependencies,e!==null&&Ci(e)&&(Le=!0))}function Sf(e,t,a,n){ee=e;var i=0;do{if(Tn&&(An=null),Tl=0,Tn=!1,25<=i)throw Error(c(301));if(i+=1,Ce=me=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}R.H=Vx,r=t(a,n)}while(Tn);return r}function qx(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?Al(t):t,e=e.useState()[0],(me!==null?me.memoizedState:null)!==e&&(ee.flags|=1024),t}function Xo(){var e=Hi!==0;return Hi=0,e}function Qo(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Zo(e){if($i){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}$i=!1}xa=0,Ce=me=ee=null,Tn=!1,Tl=Hi=0,An=null}function Fe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?ee.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function Ue(){if(me===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=me.next;var t=Ce===null?ee.memoizedState:Ce.next;if(t!==null)Ce=t,me=e;else{if(e===null)throw ee.alternate===null?Error(c(467)):Error(c(310));me=e,e={memoizedState:me.memoizedState,baseState:me.baseState,baseQueue:me.baseQueue,queue:me.queue,next:null},Ce===null?ee.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function Vo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Al(e){var t=Tl;return Tl+=1,An===null&&(An=[]),e=xf(An,e,t),t=ee,(Ce===null?t.memoizedState:Ce.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?nd:ld),e}function qi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Al(e);if(e.$$typeof===Y)return Qe(e)}throw Error(c(438,String(e)))}function Ko(e){var t=null,a=ee.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=ee.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Vo(),ee.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=re;return t.index++,a}function Kt(e,t){return typeof t=="function"?t(e):t}function Yi(e){var t=Ue();return Jo(t,me,e)}function Jo(e,t,a){var n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=a;var i=e.baseQueue,r=n.pending;if(r!==null){if(i!==null){var f=i.next;i.next=r.next,r.next=f}t.baseQueue=i=r,n.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var x=f=null,S=null,k=t,N=!1;do{var L=k.lane&-536870913;if(L!==k.lane?(oe&L)===L:(xa&L)===L){var M=k.revertLane;if(M===0)S!==null&&(S=S.next={lane:0,revertLane:0,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),L===zn&&(N=!0);else if((xa&M)===M){k=k.next,M===zn&&(N=!0);continue}else L={lane:0,revertLane:k.revertLane,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},S===null?(x=S=L,f=r):S=S.next=L,ee.lanes|=M,Sa|=M;L=k.action,Ka&&a(r,L),r=k.hasEagerState?k.eagerState:a(r,L)}else M={lane:L,revertLane:k.revertLane,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},S===null?(x=S=M,f=r):S=S.next=M,ee.lanes|=L,Sa|=L;k=k.next}while(k!==null&&k!==t);if(S===null?f=r:S.next=x,!nt(r,e.memoizedState)&&(Le=!0,N&&(a=En,a!==null)))throw a;e.memoizedState=r,e.baseState=f,e.baseQueue=S,n.lastRenderedState=r}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Wo(e){var t=Ue(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,r=t.memoizedState;if(i!==null){a.pending=null;var f=i=i.next;do r=e(r,f.action),f=f.next;while(f!==i);nt(r,t.memoizedState)||(Le=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function zf(e,t,a){var n=ee,i=Ue(),r=fe;if(r){if(a===void 0)throw Error(c(407));a=a()}else a=t();var f=!nt((me||i).memoizedState,a);f&&(i.memoizedState=a,Le=!0),i=i.queue;var x=Tf.bind(null,n,i,e);if(kl(2048,8,x,[e]),i.getSnapshot!==t||f||Ce!==null&&Ce.memoizedState.tag&1){if(n.flags|=2048,kn(9,Gi(),jf.bind(null,n,i,a,t),null),Se===null)throw Error(c(349));r||(xa&124)!==0||Ef(n,t,a)}return a}function Ef(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ee.updateQueue,t===null?(t=Vo(),ee.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function jf(e,t,a,n){t.value=a,t.getSnapshot=n,Af(t)&&kf(e)}function Tf(e,t,a){return a(function(){Af(t)&&kf(e)})}function Af(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!nt(e,a)}catch{return!0}}function kf(e){var t=yn(e,2);t!==null&&ct(t,e,2)}function Fo(e){var t=Fe();if(typeof e=="function"){var a=e;if(e=a(),Ka){ua(!0);try{a()}finally{ua(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kt,lastRenderedState:e},t}function Mf(e,t,a,n){return e.baseState=a,Jo(e,me,typeof n=="function"?n:Kt)}function Yx(e,t,a,n,i){if(Qi(e))throw Error(c(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){r.listeners.push(f)}};R.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,Df(t,r)):(r.next=a.next,t.pending=a.next=r)}}function Df(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var r=R.T,f={};R.T=f;try{var x=a(i,n),S=R.S;S!==null&&S(f,x),Rf(e,t,x)}catch(k){Po(e,t,k)}finally{R.T=r}}else try{r=a(i,n),Rf(e,t,r)}catch(k){Po(e,t,k)}}function Rf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Of(e,t,n)},function(n){return Po(e,t,n)}):Of(e,t,a)}function Of(e,t,a){t.status="fulfilled",t.value=a,Cf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Df(e,a)))}function Po(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Cf(t),t=t.next;while(t!==n)}e.action=null}function Cf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Uf(e,t){return t}function Nf(e,t){if(fe){var a=Se.formState;if(a!==null){e:{var n=ee;if(fe){if(Ae){t:{for(var i=Ae,r=Mt;i.nodeType!==8;){if(!r){i=null;break t}if(i=Et(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ae=Et(i.nextSibling),n=i.data==="F!";break e}}Xa(n)}n=!1}n&&(t=a[0])}}return a=Fe(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Uf,lastRenderedState:t},a.queue=n,a=ed.bind(null,ee,n),n.dispatch=a,n=Fo(!1),r=nu.bind(null,ee,!1,n.queue),n=Fe(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=Yx.bind(null,ee,i,r,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function Bf(e){var t=Ue();return _f(t,me,e)}function _f(e,t,a){if(t=Jo(e,t,Uf)[0],e=Yi(Kt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Al(t)}catch(f){throw f===wl?Bi:f}else n=t;t=Ue();var i=t.queue,r=i.dispatch;return a!==t.memoizedState&&(ee.flags|=2048,kn(9,Gi(),Gx.bind(null,i,a),null)),[n,r,e]}function Gx(e,t){e.action=t}function Lf(e){var t=Ue(),a=me;if(a!==null)return _f(t,a,e);Ue(),t=t.memoizedState,a=Ue();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function kn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=ee.updateQueue,t===null&&(t=Vo(),ee.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Gi(){return{destroy:void 0,resource:void 0}}function $f(){return Ue().memoizedState}function Xi(e,t,a,n){var i=Fe();n=n===void 0?null:n,ee.flags|=e,i.memoizedState=kn(1|t,Gi(),a,n)}function kl(e,t,a,n){var i=Ue();n=n===void 0?null:n;var r=i.memoizedState.inst;me!==null&&n!==null&&Yo(n,me.memoizedState.deps)?i.memoizedState=kn(t,r,a,n):(ee.flags|=e,i.memoizedState=kn(1|t,r,a,n))}function Hf(e,t){Xi(8390656,8,e,t)}function qf(e,t){kl(2048,8,e,t)}function Yf(e,t){return kl(4,2,e,t)}function Gf(e,t){return kl(4,4,e,t)}function Xf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qf(e,t,a){a=a!=null?a.concat([e]):null,kl(4,4,Xf.bind(null,t,e),a)}function Io(){}function Zf(e,t){var a=Ue();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Yo(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Vf(e,t){var a=Ue();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Yo(t,n[1]))return n[0];if(n=e(),Ka){ua(!0);try{e()}finally{ua(!1)}}return a.memoizedState=[n,t],n}function eu(e,t,a){return a===void 0||(xa&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=Wd(),ee.lanes|=e,Sa|=e,a)}function Kf(e,t,a,n){return nt(a,t)?a:jn.current!==null?(e=eu(e,a,n),nt(e,t)||(Le=!0),e):(xa&42)===0?(Le=!0,e.memoizedState=a):(e=Wd(),ee.lanes|=e,Sa|=e,t)}function Jf(e,t,a,n,i){var r=q.p;q.p=r!==0&&8>r?r:8;var f=R.T,x={};R.T=x,nu(e,!1,t,a);try{var S=i(),k=R.S;if(k!==null&&k(x,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var N=$x(S,n);Ml(e,t,N,ut(e))}else Ml(e,t,n,ut(e))}catch(L){Ml(e,t,{then:function(){},status:"rejected",reason:L},ut())}finally{q.p=r,R.T=f}}function Xx(){}function tu(e,t,a,n){if(e.tag!==5)throw Error(c(476));var i=Wf(e).queue;Jf(e,i,t,G,a===null?Xx:function(){return Ff(e),a(n)})}function Wf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:G,baseState:G,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kt,lastRenderedState:G},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kt,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ff(e){var t=Wf(e).next.queue;Ml(e,t,{},ut())}function au(){return Qe(Vl)}function Pf(){return Ue().memoizedState}function If(){return Ue().memoizedState}function Qx(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=ut();e=pa(a);var n=ha(t,e,a);n!==null&&(ct(n,t,a),zl(n,t,a)),t={cache:Oo()},e.payload=t;return}t=t.return}}function Zx(e,t,a){var n=ut();a={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},Qi(e)?td(t,a):(a=So(e,t,a,n),a!==null&&(ct(a,e,n),ad(a,t,n)))}function ed(e,t,a){var n=ut();Ml(e,t,a,n)}function Ml(e,t,a,n){var i={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(Qi(e))td(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var f=t.lastRenderedState,x=r(f,a);if(i.hasEagerState=!0,i.eagerState=x,nt(x,f))return ki(e,t,i,0),Se===null&&Ai(),!1}catch{}finally{}if(a=So(e,t,i,n),a!==null)return ct(a,e,n),ad(a,t,n),!0}return!1}function nu(e,t,a,n){if(n={lane:2,revertLane:Nu(),action:n,hasEagerState:!1,eagerState:null,next:null},Qi(e)){if(t)throw Error(c(479))}else t=So(e,a,n,2),t!==null&&ct(t,e,2)}function Qi(e){var t=e.alternate;return e===ee||t!==null&&t===ee}function td(e,t){Tn=$i=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function ad(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,cs(e,a)}}var Zi={readContext:Qe,use:qi,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useLayoutEffect:De,useInsertionEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useSyncExternalStore:De,useId:De,useHostTransitionStatus:De,useFormState:De,useActionState:De,useOptimistic:De,useMemoCache:De,useCacheRefresh:De},nd={readContext:Qe,use:qi,useCallback:function(e,t){return Fe().memoizedState=[e,t===void 0?null:t],e},useContext:Qe,useEffect:Hf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Xi(4194308,4,Xf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Xi(4194308,4,e,t)},useInsertionEffect:function(e,t){Xi(4,2,e,t)},useMemo:function(e,t){var a=Fe();t=t===void 0?null:t;var n=e();if(Ka){ua(!0);try{e()}finally{ua(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Fe();if(a!==void 0){var i=a(t);if(Ka){ua(!0);try{a(t)}finally{ua(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=Zx.bind(null,ee,e),[n.memoizedState,e]},useRef:function(e){var t=Fe();return e={current:e},t.memoizedState=e},useState:function(e){e=Fo(e);var t=e.queue,a=ed.bind(null,ee,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Io,useDeferredValue:function(e,t){var a=Fe();return eu(a,e,t)},useTransition:function(){var e=Fo(!1);return e=Jf.bind(null,ee,e.queue,!0,!1),Fe().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=ee,i=Fe();if(fe){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),Se===null)throw Error(c(349));(oe&124)!==0||Ef(n,t,a)}i.memoizedState=a;var r={value:a,getSnapshot:t};return i.queue=r,Hf(Tf.bind(null,n,r,e),[e]),n.flags|=2048,kn(9,Gi(),jf.bind(null,n,r,a,t),null),a},useId:function(){var e=Fe(),t=Se.identifierPrefix;if(fe){var a=Qt,n=Xt;a=(n&~(1<<32-at(n)-1)).toString(32)+a,t="«"+t+"R"+a,a=Hi++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=Hx++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:au,useFormState:Nf,useActionState:Nf,useOptimistic:function(e){var t=Fe();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=nu.bind(null,ee,!0,a),a.dispatch=t,[e,t]},useMemoCache:Ko,useCacheRefresh:function(){return Fe().memoizedState=Qx.bind(null,ee)}},ld={readContext:Qe,use:qi,useCallback:Zf,useContext:Qe,useEffect:qf,useImperativeHandle:Qf,useInsertionEffect:Yf,useLayoutEffect:Gf,useMemo:Vf,useReducer:Yi,useRef:$f,useState:function(){return Yi(Kt)},useDebugValue:Io,useDeferredValue:function(e,t){var a=Ue();return Kf(a,me.memoizedState,e,t)},useTransition:function(){var e=Yi(Kt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Al(e),t]},useSyncExternalStore:zf,useId:Pf,useHostTransitionStatus:au,useFormState:Bf,useActionState:Bf,useOptimistic:function(e,t){var a=Ue();return Mf(a,me,e,t)},useMemoCache:Ko,useCacheRefresh:If},Vx={readContext:Qe,use:qi,useCallback:Zf,useContext:Qe,useEffect:qf,useImperativeHandle:Qf,useInsertionEffect:Yf,useLayoutEffect:Gf,useMemo:Vf,useReducer:Wo,useRef:$f,useState:function(){return Wo(Kt)},useDebugValue:Io,useDeferredValue:function(e,t){var a=Ue();return me===null?eu(a,e,t):Kf(a,me.memoizedState,e,t)},useTransition:function(){var e=Wo(Kt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Al(e),t]},useSyncExternalStore:zf,useId:Pf,useHostTransitionStatus:au,useFormState:Lf,useActionState:Lf,useOptimistic:function(e,t){var a=Ue();return me!==null?Mf(a,me,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ko,useCacheRefresh:If},Mn=null,Dl=0;function Vi(e){var t=Dl;return Dl+=1,Mn===null&&(Mn=[]),xf(Mn,e,t)}function Rl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ki(e,t){throw t.$$typeof===E?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function id(e){var t=e._init;return t(e._payload)}function rd(e){function t(j,z){if(e){var T=j.deletions;T===null?(j.deletions=[z],j.flags|=16):T.push(z)}}function a(j,z){if(!e)return null;for(;z!==null;)t(j,z),z=z.sibling;return null}function n(j){for(var z=new Map;j!==null;)j.key!==null?z.set(j.key,j):z.set(j.index,j),j=j.sibling;return z}function i(j,z){return j=Gt(j,z),j.index=0,j.sibling=null,j}function r(j,z,T){return j.index=T,e?(T=j.alternate,T!==null?(T=T.index,T<z?(j.flags|=67108866,z):T):(j.flags|=67108866,z)):(j.flags|=1048576,z)}function f(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function x(j,z,T,B){return z===null||z.tag!==6?(z=Eo(T,j.mode,B),z.return=j,z):(z=i(z,T),z.return=j,z)}function S(j,z,T,B){var X=T.type;return X===U?N(j,z,T.props.children,B,T.key):z!==null&&(z.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===W&&id(X)===z.type)?(z=i(z,T.props),Rl(z,T),z.return=j,z):(z=Di(T.type,T.key,T.props,null,j.mode,B),Rl(z,T),z.return=j,z)}function k(j,z,T,B){return z===null||z.tag!==4||z.stateNode.containerInfo!==T.containerInfo||z.stateNode.implementation!==T.implementation?(z=jo(T,j.mode,B),z.return=j,z):(z=i(z,T.children||[]),z.return=j,z)}function N(j,z,T,B,X){return z===null||z.tag!==7?(z=Ha(T,j.mode,B,X),z.return=j,z):(z=i(z,T),z.return=j,z)}function L(j,z,T){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=Eo(""+z,j.mode,T),z.return=j,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case A:return T=Di(z.type,z.key,z.props,null,j.mode,T),Rl(T,z),T.return=j,T;case O:return z=jo(z,j.mode,T),z.return=j,z;case W:var B=z._init;return z=B(z._payload),L(j,z,T)}if(et(z)||ve(z))return z=Ha(z,j.mode,T,null),z.return=j,z;if(typeof z.then=="function")return L(j,Vi(z),T);if(z.$$typeof===Y)return L(j,Ui(j,z),T);Ki(j,z)}return null}function M(j,z,T,B){var X=z!==null?z.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return X!==null?null:x(j,z,""+T,B);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case A:return T.key===X?S(j,z,T,B):null;case O:return T.key===X?k(j,z,T,B):null;case W:return X=T._init,T=X(T._payload),M(j,z,T,B)}if(et(T)||ve(T))return X!==null?null:N(j,z,T,B,null);if(typeof T.then=="function")return M(j,z,Vi(T),B);if(T.$$typeof===Y)return M(j,z,Ui(j,T),B);Ki(j,T)}return null}function D(j,z,T,B,X){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return j=j.get(T)||null,x(z,j,""+B,X);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case A:return j=j.get(B.key===null?T:B.key)||null,S(z,j,B,X);case O:return j=j.get(B.key===null?T:B.key)||null,k(z,j,B,X);case W:var ae=B._init;return B=ae(B._payload),D(j,z,T,B,X)}if(et(B)||ve(B))return j=j.get(T)||null,N(z,j,B,X,null);if(typeof B.then=="function")return D(j,z,T,Vi(B),X);if(B.$$typeof===Y)return D(j,z,T,Ui(z,B),X);Ki(z,B)}return null}function J(j,z,T,B){for(var X=null,ae=null,Q=z,K=z=0,He=null;Q!==null&&K<T.length;K++){Q.index>K?(He=Q,Q=null):He=Q.sibling;var ue=M(j,Q,T[K],B);if(ue===null){Q===null&&(Q=He);break}e&&Q&&ue.alternate===null&&t(j,Q),z=r(ue,z,K),ae===null?X=ue:ae.sibling=ue,ae=ue,Q=He}if(K===T.length)return a(j,Q),fe&&Ya(j,K),X;if(Q===null){for(;K<T.length;K++)Q=L(j,T[K],B),Q!==null&&(z=r(Q,z,K),ae===null?X=Q:ae.sibling=Q,ae=Q);return fe&&Ya(j,K),X}for(Q=n(Q);K<T.length;K++)He=D(Q,j,K,T[K],B),He!==null&&(e&&He.alternate!==null&&Q.delete(He.key===null?K:He.key),z=r(He,z,K),ae===null?X=He:ae.sibling=He,ae=He);return e&&Q.forEach(function(Ra){return t(j,Ra)}),fe&&Ya(j,K),X}function Z(j,z,T,B){if(T==null)throw Error(c(151));for(var X=null,ae=null,Q=z,K=z=0,He=null,ue=T.next();Q!==null&&!ue.done;K++,ue=T.next()){Q.index>K?(He=Q,Q=null):He=Q.sibling;var Ra=M(j,Q,ue.value,B);if(Ra===null){Q===null&&(Q=He);break}e&&Q&&Ra.alternate===null&&t(j,Q),z=r(Ra,z,K),ae===null?X=Ra:ae.sibling=Ra,ae=Ra,Q=He}if(ue.done)return a(j,Q),fe&&Ya(j,K),X;if(Q===null){for(;!ue.done;K++,ue=T.next())ue=L(j,ue.value,B),ue!==null&&(z=r(ue,z,K),ae===null?X=ue:ae.sibling=ue,ae=ue);return fe&&Ya(j,K),X}for(Q=n(Q);!ue.done;K++,ue=T.next())ue=D(Q,j,K,ue.value,B),ue!==null&&(e&&ue.alternate!==null&&Q.delete(ue.key===null?K:ue.key),z=r(ue,z,K),ae===null?X=ue:ae.sibling=ue,ae=ue);return e&&Q.forEach(function(Km){return t(j,Km)}),fe&&Ya(j,K),X}function be(j,z,T,B){if(typeof T=="object"&&T!==null&&T.type===U&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case A:e:{for(var X=T.key;z!==null;){if(z.key===X){if(X=T.type,X===U){if(z.tag===7){a(j,z.sibling),B=i(z,T.props.children),B.return=j,j=B;break e}}else if(z.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===W&&id(X)===z.type){a(j,z.sibling),B=i(z,T.props),Rl(B,T),B.return=j,j=B;break e}a(j,z);break}else t(j,z);z=z.sibling}T.type===U?(B=Ha(T.props.children,j.mode,B,T.key),B.return=j,j=B):(B=Di(T.type,T.key,T.props,null,j.mode,B),Rl(B,T),B.return=j,j=B)}return f(j);case O:e:{for(X=T.key;z!==null;){if(z.key===X)if(z.tag===4&&z.stateNode.containerInfo===T.containerInfo&&z.stateNode.implementation===T.implementation){a(j,z.sibling),B=i(z,T.children||[]),B.return=j,j=B;break e}else{a(j,z);break}else t(j,z);z=z.sibling}B=jo(T,j.mode,B),B.return=j,j=B}return f(j);case W:return X=T._init,T=X(T._payload),be(j,z,T,B)}if(et(T))return J(j,z,T,B);if(ve(T)){if(X=ve(T),typeof X!="function")throw Error(c(150));return T=X.call(T),Z(j,z,T,B)}if(typeof T.then=="function")return be(j,z,Vi(T),B);if(T.$$typeof===Y)return be(j,z,Ui(j,T),B);Ki(j,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,z!==null&&z.tag===6?(a(j,z.sibling),B=i(z,T),B.return=j,j=B):(a(j,z),B=Eo(T,j.mode,B),B.return=j,j=B),f(j)):a(j,z)}return function(j,z,T,B){try{Dl=0;var X=be(j,z,T,B);return Mn=null,X}catch(Q){if(Q===wl||Q===Bi)throw Q;var ae=lt(29,Q,null,j.mode);return ae.lanes=B,ae.return=j,ae}finally{}}}var Dn=rd(!0),od=rd(!1),bt=Oe(null),Dt=null;function ma(e){var t=e.alternate;de(Be,Be.current&1),de(bt,e),Dt===null&&(t===null||jn.current!==null||t.memoizedState!==null)&&(Dt=e)}function ud(e){if(e.tag===22){if(de(Be,Be.current),de(bt,e),Dt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Dt=e)}}else ga()}function ga(){de(Be,Be.current),de(bt,bt.current)}function Jt(e){we(bt),Dt===e&&(Dt=null),we(Be)}var Be=Oe(0);function Ji(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||Vu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function lu(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:b({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var iu={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=ut(),i=pa(n);i.payload=t,a!=null&&(i.callback=a),t=ha(e,i,n),t!==null&&(ct(t,e,n),zl(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=ut(),i=pa(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=ha(e,i,n),t!==null&&(ct(t,e,n),zl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=ut(),n=pa(a);n.tag=2,t!=null&&(n.callback=t),t=ha(e,n,a),t!==null&&(ct(t,e,a),zl(t,e,a))}};function cd(e,t,a,n,i,r,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,f):t.prototype&&t.prototype.isPureReactComponent?!pl(a,n)||!pl(i,r):!0}function sd(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&iu.enqueueReplaceState(t,t.state,null)}function Ja(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=b({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}var Wi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}};function fd(e){Wi(e)}function dd(e){}function pd(e){Wi(e)}function Fi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function hd(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function ru(e,t,a){return a=pa(a),a.tag=3,a.payload={element:null},a.callback=function(){Fi(e,t)},a}function xd(e){return e=pa(e),e.tag=3,e}function md(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var r=n.value;e.payload=function(){return i(r)},e.callback=function(){hd(t,a,n)}}var f=a.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(e.callback=function(){hd(t,a,n),typeof i!="function"&&(za===null?za=new Set([this]):za.add(this));var x=n.stack;this.componentDidCatch(n.value,{componentStack:x!==null?x:""})})}function Kx(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&bl(t,a,i,!0),a=bt.current,a!==null){switch(a.tag){case 13:return Dt===null?Du():a.alternate===null&&ke===0&&(ke=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===No?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Ou(e,n,i)),!1;case 22:return a.flags|=65536,n===No?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Ou(e,n,i)),!1}throw Error(c(435,a.tag))}return Ou(e,n,i),Du(),!1}if(fe)return t=bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==ko&&(e=Error(c(422),{cause:n}),gl(ht(e,a)))):(n!==ko&&(t=Error(c(423),{cause:n}),gl(ht(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=ht(n,a),i=ru(e.stateNode,n,i),Lo(e,i),ke!==4&&(ke=2)),!1;var r=Error(c(520),{cause:n});if(r=ht(r,a),Ll===null?Ll=[r]:Ll.push(r),ke!==4&&(ke=2),t===null)return!0;n=ht(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=ru(a.stateNode,n,e),Lo(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(za===null||!za.has(r))))return a.flags|=65536,i&=-i,a.lanes|=i,i=xd(i),md(i,e,a,n),Lo(a,i),!1}a=a.return}while(a!==null);return!1}var gd=Error(c(461)),Le=!1;function qe(e,t,a,n){t.child=e===null?od(t,null,a,n):Dn(t,e.child,a,n)}function bd(e,t,a,n,i){a=a.render;var r=t.ref;if("ref"in n){var f={};for(var x in n)x!=="ref"&&(f[x]=n[x])}else f=n;return Za(t),n=Go(e,t,a,f,r,i),x=Xo(),e!==null&&!Le?(Qo(e,t,i),Wt(e,t,i)):(fe&&x&&To(t),t.flags|=1,qe(e,t,n,i),t.child)}function yd(e,t,a,n,i){if(e===null){var r=a.type;return typeof r=="function"&&!zo(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,vd(e,t,r,n,i)):(e=Di(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!hu(e,i)){var f=r.memoizedProps;if(a=a.compare,a=a!==null?a:pl,a(f,n)&&e.ref===t.ref)return Wt(e,t,i)}return t.flags|=1,e=Gt(r,n),e.ref=t.ref,e.return=t,t.child=e}function vd(e,t,a,n,i){if(e!==null){var r=e.memoizedProps;if(pl(r,n)&&e.ref===t.ref)if(Le=!1,t.pendingProps=n=r,hu(e,i))(e.flags&131072)!==0&&(Le=!0);else return t.lanes=e.lanes,Wt(e,t,i)}return ou(e,t,a,n,i)}function wd(e,t,a){var n=t.pendingProps,i=n.children,r=e!==null?e.memoizedState:null;if(n.mode==="hidden"){if((t.flags&128)!==0){if(n=r!==null?r.baseLanes|a:a,e!==null){for(i=t.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;t.childLanes=r&~n}else t.childLanes=0,t.child=null;return Sd(e,t,n,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ni(t,r!==null?r.cachePool:null),r!==null?vf(t,r):Ho(),ud(t);else return t.lanes=t.childLanes=536870912,Sd(e,t,r!==null?r.baseLanes|a:a,a)}else r!==null?(Ni(t,r.cachePool),vf(t,r),ga(),t.memoizedState=null):(e!==null&&Ni(t,null),Ho(),ga());return qe(e,t,i,a),t.child}function Sd(e,t,a,n){var i=Uo();return i=i===null?null:{parent:Ne._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Ni(t,null),Ho(),ud(t),e!==null&&bl(e,t,n,!0),null}function Pi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function ou(e,t,a,n,i){return Za(t),a=Go(e,t,a,n,void 0,i),n=Xo(),e!==null&&!Le?(Qo(e,t,i),Wt(e,t,i)):(fe&&n&&To(t),t.flags|=1,qe(e,t,a,i),t.child)}function zd(e,t,a,n,i,r){return Za(t),t.updateQueue=null,a=Sf(t,n,a,i),wf(e),n=Xo(),e!==null&&!Le?(Qo(e,t,r),Wt(e,t,r)):(fe&&n&&To(t),t.flags|=1,qe(e,t,a,r),t.child)}function Ed(e,t,a,n,i){if(Za(t),t.stateNode===null){var r=vn,f=a.contextType;typeof f=="object"&&f!==null&&(r=Qe(f)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=iu,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},Bo(t),f=a.contextType,r.context=typeof f=="object"&&f!==null?Qe(f):vn,r.state=t.memoizedState,f=a.getDerivedStateFromProps,typeof f=="function"&&(lu(t,a,f,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(f=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),f!==r.state&&iu.enqueueReplaceState(r,r.state,null),jl(t,n,r,i),El(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var x=t.memoizedProps,S=Ja(a,x);r.props=S;var k=r.context,N=a.contextType;f=vn,typeof N=="object"&&N!==null&&(f=Qe(N));var L=a.getDerivedStateFromProps;N=typeof L=="function"||typeof r.getSnapshotBeforeUpdate=="function",x=t.pendingProps!==x,N||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(x||k!==f)&&sd(t,r,n,f),da=!1;var M=t.memoizedState;r.state=M,jl(t,n,r,i),El(),k=t.memoizedState,x||M!==k||da?(typeof L=="function"&&(lu(t,a,L,n),k=t.memoizedState),(S=da||cd(t,a,S,n,M,k,f))?(N||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=k),r.props=n,r.state=k,r.context=f,n=S):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,_o(e,t),f=t.memoizedProps,N=Ja(a,f),r.props=N,L=t.pendingProps,M=r.context,k=a.contextType,S=vn,typeof k=="object"&&k!==null&&(S=Qe(k)),x=a.getDerivedStateFromProps,(k=typeof x=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(f!==L||M!==S)&&sd(t,r,n,S),da=!1,M=t.memoizedState,r.state=M,jl(t,n,r,i),El();var D=t.memoizedState;f!==L||M!==D||da||e!==null&&e.dependencies!==null&&Ci(e.dependencies)?(typeof x=="function"&&(lu(t,a,x,n),D=t.memoizedState),(N=da||cd(t,a,N,n,M,D,S)||e!==null&&e.dependencies!==null&&Ci(e.dependencies))?(k||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,D,S),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,D,S)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=D),r.props=n,r.state=D,r.context=S,n=N):(typeof r.componentDidUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,Pi(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=Dn(t,e.child,null,i),t.child=Dn(t,null,a,i)):qe(e,t,a,i),t.memoizedState=r.state,e=t.child):e=Wt(e,t,i),e}function jd(e,t,a,n){return ml(),t.flags|=256,qe(e,t,a,n),t.child}var uu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function cu(e){return{baseLanes:e,cachePool:df()}}function su(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=yt),e}function Td(e,t,a){var n=t.pendingProps,i=!1,r=(t.flags&128)!==0,f;if((f=r)||(f=e!==null&&e.memoizedState===null?!1:(Be.current&2)!==0),f&&(i=!0,t.flags&=-129),f=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(i?ma(t):ga(),fe){var x=Ae,S;if(S=x){e:{for(S=x,x=Mt;S.nodeType!==8;){if(!x){x=null;break e}if(S=Et(S.nextSibling),S===null){x=null;break e}}x=S}x!==null?(t.memoizedState={dehydrated:x,treeContext:qa!==null?{id:Xt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},S=lt(18,null,null,0),S.stateNode=x,S.return=t,t.child=S,Ke=t,Ae=null,S=!0):S=!1}S||Xa(t)}if(x=t.memoizedState,x!==null&&(x=x.dehydrated,x!==null))return Vu(x)?t.lanes=32:t.lanes=536870912,null;Jt(t)}return x=n.children,n=n.fallback,i?(ga(),i=t.mode,x=Ii({mode:"hidden",children:x},i),n=Ha(n,i,a,null),x.return=t,n.return=t,x.sibling=n,t.child=x,i=t.child,i.memoizedState=cu(a),i.childLanes=su(e,f,a),t.memoizedState=uu,n):(ma(t),fu(t,x))}if(S=e.memoizedState,S!==null&&(x=S.dehydrated,x!==null)){if(r)t.flags&256?(ma(t),t.flags&=-257,t=du(e,t,a)):t.memoizedState!==null?(ga(),t.child=e.child,t.flags|=128,t=null):(ga(),i=n.fallback,x=t.mode,n=Ii({mode:"visible",children:n.children},x),i=Ha(i,x,a,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,Dn(t,e.child,null,a),n=t.child,n.memoizedState=cu(a),n.childLanes=su(e,f,a),t.memoizedState=uu,t=i);else if(ma(t),Vu(x)){if(f=x.nextSibling&&x.nextSibling.dataset,f)var k=f.dgst;f=k,n=Error(c(419)),n.stack="",n.digest=f,gl({value:n,source:null,stack:null}),t=du(e,t,a)}else if(Le||bl(e,t,a,!1),f=(a&e.childLanes)!==0,Le||f){if(f=Se,f!==null&&(n=a&-a,n=(n&42)!==0?1:Vr(n),n=(n&(f.suspendedLanes|a))!==0?0:n,n!==0&&n!==S.retryLane))throw S.retryLane=n,yn(e,n),ct(f,e,n),gd;x.data==="$?"||Du(),t=du(e,t,a)}else x.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=S.treeContext,Ae=Et(x.nextSibling),Ke=t,fe=!0,Ga=null,Mt=!1,e!==null&&(mt[gt++]=Xt,mt[gt++]=Qt,mt[gt++]=qa,Xt=e.id,Qt=e.overflow,qa=t),t=fu(t,n.children),t.flags|=4096);return t}return i?(ga(),i=n.fallback,x=t.mode,S=e.child,k=S.sibling,n=Gt(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,k!==null?i=Gt(k,i):(i=Ha(i,x,a,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,x=e.child.memoizedState,x===null?x=cu(a):(S=x.cachePool,S!==null?(k=Ne._currentValue,S=S.parent!==k?{parent:k,pool:k}:S):S=df(),x={baseLanes:x.baseLanes|a,cachePool:S}),i.memoizedState=x,i.childLanes=su(e,f,a),t.memoizedState=uu,n):(ma(t),a=e.child,e=a.sibling,a=Gt(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(f=t.deletions,f===null?(t.deletions=[e],t.flags|=16):f.push(e)),t.child=a,t.memoizedState=null,a)}function fu(e,t){return t=Ii({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ii(e,t){return e=lt(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function du(e,t,a){return Dn(t,e.child,null,a),e=fu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ad(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Do(e.return,t,a)}function pu(e,t,a,n,i){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i)}function kd(e,t,a){var n=t.pendingProps,i=n.revealOrder,r=n.tail;if(qe(e,t,n.children,a),n=Be.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ad(e,a,t);else if(e.tag===19)Ad(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}switch(de(Be,n),i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&Ji(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),pu(t,!1,i,a,r);break;case"backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ji(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}pu(t,!0,a,null,r);break;case"together":pu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Wt(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Sa|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(bl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=Gt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Gt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function hu(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ci(e)))}function Jx(e,t,a){switch(t.tag){case 3:si(t,t.stateNode.containerInfo),fa(t,Ne,e.memoizedState.cache),ml();break;case 27:case 5:Yr(t);break;case 4:si(t,t.stateNode.containerInfo);break;case 10:fa(t,t.type,t.memoizedProps.value);break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(ma(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Td(e,t,a):(ma(t),e=Wt(e,t,a),e!==null?e.sibling:null);ma(t);break;case 19:var i=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(bl(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return kd(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),de(Be,Be.current),n)break;return null;case 22:case 23:return t.lanes=0,wd(e,t,a);case 24:fa(t,Ne,e.memoizedState.cache)}return Wt(e,t,a)}function Md(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Le=!0;else{if(!hu(e,a)&&(t.flags&128)===0)return Le=!1,Jx(e,t,a);Le=(e.flags&131072)!==0}else Le=!1,fe&&(t.flags&1048576)!==0&&lf(t,Oi,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var n=t.elementType,i=n._init;if(n=i(n._payload),t.type=n,typeof n=="function")zo(n)?(e=Ja(n,e),t.tag=1,t=Ed(null,t,n,e,a)):(t.tag=0,t=ou(null,t,n,e,a));else{if(n!=null){if(i=n.$$typeof,i===V){t.tag=11,t=bd(null,t,n,e,a);break e}else if(i===ce){t.tag=14,t=yd(null,t,n,e,a);break e}}throw t=At(n)||n,Error(c(306,t,""))}}return t;case 0:return ou(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=Ja(n,t.pendingProps),Ed(e,t,n,i,a);case 3:e:{if(si(t,t.stateNode.containerInfo),e===null)throw Error(c(387));n=t.pendingProps;var r=t.memoizedState;i=r.element,_o(e,t),jl(t,n,null,a);var f=t.memoizedState;if(n=f.cache,fa(t,Ne,n),n!==r.cache&&Ro(t,[Ne],a,!0),El(),n=f.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:f.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=jd(e,t,n,a);break e}else if(n!==i){i=ht(Error(c(424)),t),gl(i),t=jd(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ae=Et(e.firstChild),Ke=t,fe=!0,Ga=null,Mt=!0,a=od(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(ml(),n===i){t=Wt(e,t,a);break e}qe(e,t,n,a)}t=t.child}return t;case 26:return Pi(e,t),e===null?(a=Cp(t.type,null,t.pendingProps,null))?t.memoizedState=a:fe||(a=t.type,e=t.pendingProps,n=pr(oa.current).createElement(a),n[Xe]=t,n[Je]=e,Ge(n,a,e),_e(n),t.stateNode=n):t.memoizedState=Cp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Yr(t),e===null&&fe&&(n=t.stateNode=Dp(t.type,t.pendingProps,oa.current),Ke=t,Mt=!0,i=Ae,Ta(t.type)?(Ku=i,Ae=Et(n.firstChild)):Ae=i),qe(e,t,t.pendingProps.children,a),Pi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((i=n=Ae)&&(n=zm(n,t.type,t.pendingProps,Mt),n!==null?(t.stateNode=n,Ke=t,Ae=Et(n.firstChild),Mt=!1,i=!0):i=!1),i||Xa(t)),Yr(t),i=t.type,r=t.pendingProps,f=e!==null?e.memoizedProps:null,n=r.children,Xu(i,r)?n=null:f!==null&&Xu(i,f)&&(t.flags|=32),t.memoizedState!==null&&(i=Go(e,t,qx,null,null,a),Vl._currentValue=i),Pi(e,t),qe(e,t,n,a),t.child;case 6:return e===null&&fe&&((e=a=Ae)&&(a=Em(a,t.pendingProps,Mt),a!==null?(t.stateNode=a,Ke=t,Ae=null,e=!0):e=!1),e||Xa(t)),null;case 13:return Td(e,t,a);case 4:return si(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Dn(t,null,n,a):qe(e,t,n,a),t.child;case 11:return bd(e,t,t.type,t.pendingProps,a);case 7:return qe(e,t,t.pendingProps,a),t.child;case 8:return qe(e,t,t.pendingProps.children,a),t.child;case 12:return qe(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,fa(t,t.type,n.value),qe(e,t,n.children,a),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,Za(t),i=Qe(i),n=n(i),t.flags|=1,qe(e,t,n,a),t.child;case 14:return yd(e,t,t.type,t.pendingProps,a);case 15:return vd(e,t,t.type,t.pendingProps,a);case 19:return kd(e,t,a);case 31:return n=t.pendingProps,a=t.mode,n={mode:n.mode,children:n.children},e===null?(a=Ii(n,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Gt(e.child,n),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return wd(e,t,a);case 24:return Za(t),n=Qe(Ne),e===null?(i=Uo(),i===null&&(i=Se,r=Oo(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=a),i=r),t.memoizedState={parent:n,cache:i},Bo(t),fa(t,Ne,i)):((e.lanes&a)!==0&&(_o(e,t),jl(t,null,null,a),El()),i=e.memoizedState,r=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),fa(t,Ne,n)):(n=r.cache,fa(t,Ne,n),n!==i.cache&&Ro(t,[Ne],a,!0))),qe(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function Ft(e){e.flags|=4}function Dd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Lp(t)){if(t=bt.current,t!==null&&((oe&4194048)===oe?Dt!==null:(oe&62914560)!==oe&&(oe&536870912)===0||t!==Dt))throw Sl=No,pf;e.flags|=8192}}function er(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?os():536870912,e.lanes|=t,Un|=t)}function Ol(e,t){if(!fe)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Wx(e,t,a){var n=t.pendingProps;switch(Ao(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Te(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Vt(Ne),nn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(xl(t)?Ft(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,uf())),Te(t),null;case 26:return a=t.memoizedState,e===null?(Ft(t),a!==null?(Te(t),Dd(t,a)):(Te(t),t.flags&=-16777217)):a?a!==e.memoizedState?(Ft(t),Te(t),Dd(t,a)):(Te(t),t.flags&=-16777217):(e.memoizedProps!==n&&Ft(t),Te(t),t.flags&=-16777217),null;case 27:fi(t),a=oa.current;var i=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ft(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Te(t),null}e=ie.current,xl(t)?rf(t):(e=Dp(i,n,a),t.stateNode=e,Ft(t))}return Te(t),null;case 5:if(fi(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ft(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Te(t),null}if(e=ie.current,xl(t))rf(t);else{switch(i=pr(oa.current),e){case 1:e=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof n.is=="string"?i.createElement("select",{is:n.is}):i.createElement("select"),n.multiple?e.multiple=!0:n.size&&(e.size=n.size);break;default:e=typeof n.is=="string"?i.createElement(a,{is:n.is}):i.createElement(a)}}e[Xe]=t,e[Je]=n;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=e;e:switch(Ge(e,a,n),a){case"button":case"input":case"select":case"textarea":e=!!n.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Ft(t)}}return Te(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Ft(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(e=oa.current,xl(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=Ke,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[Xe]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||zp(e.nodeValue,a)),e||Xa(t)}else e=pr(e).createTextNode(n),e[Xe]=t,t.stateNode=e}return Te(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=xl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[Xe]=t}else ml(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),i=!1}else i=uf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Jt(t),t):(Jt(t),null)}if(Jt(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=n!==null,e=e!==null&&e.memoizedState!==null,a){n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool);var r=null;n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),er(t,t.updateQueue),Te(t),null;case 4:return nn(),e===null&&$u(t.stateNode.containerInfo),Te(t),null;case 10:return Vt(t.type),Te(t),null;case 19:if(we(Be),i=t.memoizedState,i===null)return Te(t),null;if(n=(t.flags&128)!==0,r=i.rendering,r===null)if(n)Ol(i,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Ji(e),r!==null){for(t.flags|=128,Ol(i,!1),e=r.updateQueue,t.updateQueue=e,er(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)nf(a,e),a=a.sibling;return de(Be,Be.current&1|2),t.child}e=e.sibling}i.tail!==null&&kt()>nr&&(t.flags|=128,n=!0,Ol(i,!1),t.lanes=4194304)}else{if(!n)if(e=Ji(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,er(t,e),Ol(i,!0),i.tail===null&&i.tailMode==="hidden"&&!r.alternate&&!fe)return Te(t),null}else 2*kt()-i.renderingStartTime>nr&&a!==536870912&&(t.flags|=128,n=!0,Ol(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=kt(),t.sibling=null,e=Be.current,de(Be,n?e&1|2:e&1),t):(Te(t),null);case 22:case 23:return Jt(t),qo(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),a=t.updateQueue,a!==null&&er(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&we(Va),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Vt(Ne),Te(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function Fx(e,t){switch(Ao(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vt(Ne),nn(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return fi(t),null;case 13:if(Jt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));ml()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return we(Be),null;case 4:return nn(),null;case 10:return Vt(t.type),null;case 22:case 23:return Jt(t),qo(),e!==null&&we(Va),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Vt(Ne),null;case 25:return null;default:return null}}function Rd(e,t){switch(Ao(t),t.tag){case 3:Vt(Ne),nn();break;case 26:case 27:case 5:fi(t);break;case 4:nn();break;case 13:Jt(t);break;case 19:we(Be);break;case 10:Vt(t.type);break;case 22:case 23:Jt(t),qo(),e!==null&&we(Va);break;case 24:Vt(Ne)}}function Cl(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var r=a.create,f=a.inst;n=r(),f.destroy=n}a=a.next}while(a!==i)}}catch(x){ye(t,t.return,x)}}function ba(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&e)===e){var f=n.inst,x=f.destroy;if(x!==void 0){f.destroy=void 0,i=t;var S=a,k=x;try{k()}catch(N){ye(i,S,N)}}}n=n.next}while(n!==r)}}catch(N){ye(t,t.return,N)}}function Od(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{yf(t,a)}catch(n){ye(e,e.return,n)}}}function Cd(e,t,a){a.props=Ja(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){ye(e,t,n)}}function Ul(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(i){ye(e,t,i)}}function Rt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){ye(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){ye(e,t,i)}else a.current=null}function Ud(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){ye(e,e.return,i)}}function xu(e,t,a){try{var n=e.stateNode;bm(n,e.type,a,t),n[Je]=t}catch(i){ye(e,e.return,i)}}function Nd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ta(e.type)||e.tag===4}function mu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Nd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ta(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gu(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=dr));else if(n!==4&&(n===27&&Ta(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(gu(e,t,a),e=e.sibling;e!==null;)gu(e,t,a),e=e.sibling}function tr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Ta(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(tr(e,t,a),e=e.sibling;e!==null;)tr(e,t,a),e=e.sibling}function Bd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Ge(t,n,a),t[Xe]=e,t[Je]=a}catch(r){ye(e,e.return,r)}}var Pt=!1,Re=!1,bu=!1,_d=typeof WeakSet=="function"?WeakSet:Set,$e=null;function Px(e,t){if(e=e.containerInfo,Yu=yr,e=Vs(e),mo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var f=0,x=-1,S=-1,k=0,N=0,L=e,M=null;t:for(;;){for(var D;L!==a||i!==0&&L.nodeType!==3||(x=f+i),L!==r||n!==0&&L.nodeType!==3||(S=f+n),L.nodeType===3&&(f+=L.nodeValue.length),(D=L.firstChild)!==null;)M=L,L=D;for(;;){if(L===e)break t;if(M===a&&++k===i&&(x=f),M===r&&++N===n&&(S=f),(D=L.nextSibling)!==null)break;L=M,M=L.parentNode}L=D}a=x===-1||S===-1?null:{start:x,end:S}}else a=null}a=a||{start:0,end:0}}else a=null;for(Gu={focusedElem:e,selectionRange:a},yr=!1,$e=t;$e!==null;)if(t=$e,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,$e=e;else for(;$e!==null;){switch(t=$e,r=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,a=t,i=r.memoizedProps,r=r.memoizedState,n=a.stateNode;try{var J=Ja(a.type,i,a.elementType===a.type);e=n.getSnapshotBeforeUpdate(J,r),n.__reactInternalSnapshotBeforeUpdate=e}catch(Z){ye(a,a.return,Z)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Zu(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Zu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,$e=e;break}$e=t.return}}function Ld(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ya(e,a),n&4&&Cl(5,a);break;case 1:if(ya(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(f){ye(a,a.return,f)}else{var i=Ja(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(f){ye(a,a.return,f)}}n&64&&Od(a),n&512&&Ul(a,a.return);break;case 3:if(ya(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{yf(e,t)}catch(f){ye(a,a.return,f)}}break;case 27:t===null&&n&4&&Bd(a);case 26:case 5:ya(e,a),t===null&&n&4&&Ud(a),n&512&&Ul(a,a.return);break;case 12:ya(e,a);break;case 13:ya(e,a),n&4&&qd(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=om.bind(null,a),jm(e,a))));break;case 22:if(n=a.memoizedState!==null||Pt,!n){t=t!==null&&t.memoizedState!==null||Re,i=Pt;var r=Re;Pt=n,(Re=t)&&!r?va(e,a,(a.subtreeFlags&8772)!==0):ya(e,a),Pt=i,Re=r}break;case 30:break;default:ya(e,a)}}function $d(e){var t=e.alternate;t!==null&&(e.alternate=null,$d(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ee=null,Pe=!1;function It(e,t,a){for(a=a.child;a!==null;)Hd(e,t,a),a=a.sibling}function Hd(e,t,a){if(tt&&typeof tt.onCommitFiberUnmount=="function")try{tt.onCommitFiberUnmount(tl,a)}catch{}switch(a.tag){case 26:Re||Rt(a,t),It(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Re||Rt(a,t);var n=Ee,i=Pe;Ta(a.type)&&(Ee=a.stateNode,Pe=!1),It(e,t,a),Gl(a.stateNode),Ee=n,Pe=i;break;case 5:Re||Rt(a,t);case 6:if(n=Ee,i=Pe,Ee=null,It(e,t,a),Ee=n,Pe=i,Ee!==null)if(Pe)try{(Ee.nodeType===9?Ee.body:Ee.nodeName==="HTML"?Ee.ownerDocument.body:Ee).removeChild(a.stateNode)}catch(r){ye(a,t,r)}else try{Ee.removeChild(a.stateNode)}catch(r){ye(a,t,r)}break;case 18:Ee!==null&&(Pe?(e=Ee,kp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Fl(e)):kp(Ee,a.stateNode));break;case 4:n=Ee,i=Pe,Ee=a.stateNode.containerInfo,Pe=!0,It(e,t,a),Ee=n,Pe=i;break;case 0:case 11:case 14:case 15:Re||ba(2,a,t),Re||ba(4,a,t),It(e,t,a);break;case 1:Re||(Rt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Cd(a,t,n)),It(e,t,a);break;case 21:It(e,t,a);break;case 22:Re=(n=Re)||a.memoizedState!==null,It(e,t,a),Re=n;break;default:It(e,t,a)}}function qd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fl(e)}catch(a){ye(t,t.return,a)}}function Ix(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new _d),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new _d),t;default:throw Error(c(435,e.tag))}}function yu(e,t){var a=Ix(e);t.forEach(function(n){var i=um.bind(null,e,n);a.has(n)||(a.add(n),n.then(i,i))})}function it(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],r=e,f=t,x=f;e:for(;x!==null;){switch(x.tag){case 27:if(Ta(x.type)){Ee=x.stateNode,Pe=!1;break e}break;case 5:Ee=x.stateNode,Pe=!1;break e;case 3:case 4:Ee=x.stateNode.containerInfo,Pe=!0;break e}x=x.return}if(Ee===null)throw Error(c(160));Hd(r,f,i),Ee=null,Pe=!1,r=i.alternate,r!==null&&(r.return=null),i.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)Yd(t,e),t=t.sibling}var zt=null;function Yd(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:it(t,e),rt(e),n&4&&(ba(3,e,e.return),Cl(3,e),ba(5,e,e.return));break;case 1:it(t,e),rt(e),n&512&&(Re||a===null||Rt(a,a.return)),n&64&&Pt&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=zt;if(it(t,e),rt(e),n&512&&(Re||a===null||Rt(a,a.return)),n&4){var r=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":r=i.getElementsByTagName("title")[0],(!r||r[ll]||r[Xe]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=i.createElement(n),i.head.insertBefore(r,i.querySelector("head > title"))),Ge(r,n,a),r[Xe]=e,_e(r),n=r;break e;case"link":var f=Bp("link","href",i).get(n+(a.href||""));if(f){for(var x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break t}}r=i.createElement(n),Ge(r,n,a),i.head.appendChild(r);break;case"meta":if(f=Bp("meta","content",i).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break t}}r=i.createElement(n),Ge(r,n,a),i.head.appendChild(r);break;default:throw Error(c(468,n))}r[Xe]=e,_e(r),n=r}e.stateNode=n}else _p(i,e.type,e.stateNode);else e.stateNode=Np(i,n,e.memoizedProps);else r!==n?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,n===null?_p(i,e.type,e.stateNode):Np(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&xu(e,e.memoizedProps,a.memoizedProps)}break;case 27:it(t,e),rt(e),n&512&&(Re||a===null||Rt(a,a.return)),a!==null&&n&4&&xu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(it(t,e),rt(e),n&512&&(Re||a===null||Rt(a,a.return)),e.flags&32){i=e.stateNode;try{dn(i,"")}catch(D){ye(e,e.return,D)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,xu(e,i,a!==null?a.memoizedProps:i)),n&1024&&(bu=!0);break;case 6:if(it(t,e),rt(e),n&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(D){ye(e,e.return,D)}}break;case 3:if(mr=null,i=zt,zt=hr(t.containerInfo),it(t,e),zt=i,rt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Fl(t.containerInfo)}catch(D){ye(e,e.return,D)}bu&&(bu=!1,Gd(e));break;case 4:n=zt,zt=hr(e.stateNode.containerInfo),it(t,e),rt(e),zt=n;break;case 12:it(t,e),rt(e);break;case 13:it(t,e),rt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ju=kt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yu(e,n)));break;case 22:i=e.memoizedState!==null;var S=a!==null&&a.memoizedState!==null,k=Pt,N=Re;if(Pt=k||i,Re=N||S,it(t,e),Re=N,Pt=k,rt(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||S||Pt||Re||Wa(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){S=a=t;try{if(r=S.stateNode,i)f=r.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none";else{x=S.stateNode;var L=S.memoizedProps.style,M=L!=null&&L.hasOwnProperty("display")?L.display:null;x.style.display=M==null||typeof M=="boolean"?"":(""+M).trim()}}catch(D){ye(S,S.return,D)}}}else if(t.tag===6){if(a===null){S=t;try{S.stateNode.nodeValue=i?"":S.memoizedProps}catch(D){ye(S,S.return,D)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,yu(e,a))));break;case 19:it(t,e),rt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yu(e,n)));break;case 30:break;case 21:break;default:it(t,e),rt(e)}}function rt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Nd(n)){a=n;break}n=n.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var i=a.stateNode,r=mu(e);tr(e,r,i);break;case 5:var f=a.stateNode;a.flags&32&&(dn(f,""),a.flags&=-33);var x=mu(e);tr(e,x,f);break;case 3:case 4:var S=a.stateNode.containerInfo,k=mu(e);gu(e,k,S);break;default:throw Error(c(161))}}catch(N){ye(e,e.return,N)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Gd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Gd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function ya(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ld(e,t.alternate,t),t=t.sibling}function Wa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ba(4,t,t.return),Wa(t);break;case 1:Rt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Cd(t,t.return,a),Wa(t);break;case 27:Gl(t.stateNode);case 26:case 5:Rt(t,t.return),Wa(t);break;case 22:t.memoizedState===null&&Wa(t);break;case 30:Wa(t);break;default:Wa(t)}e=e.sibling}}function va(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,r=t,f=r.flags;switch(r.tag){case 0:case 11:case 15:va(i,r,a),Cl(4,r);break;case 1:if(va(i,r,a),n=r,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(k){ye(n,n.return,k)}if(n=r,i=n.updateQueue,i!==null){var x=n.stateNode;try{var S=i.shared.hiddenCallbacks;if(S!==null)for(i.shared.hiddenCallbacks=null,i=0;i<S.length;i++)bf(S[i],x)}catch(k){ye(n,n.return,k)}}a&&f&64&&Od(r),Ul(r,r.return);break;case 27:Bd(r);case 26:case 5:va(i,r,a),a&&n===null&&f&4&&Ud(r),Ul(r,r.return);break;case 12:va(i,r,a);break;case 13:va(i,r,a),a&&f&4&&qd(i,r);break;case 22:r.memoizedState===null&&va(i,r,a),Ul(r,r.return);break;case 30:break;default:va(i,r,a)}t=t.sibling}}function vu(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&yl(a))}function wu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&yl(e))}function Ot(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Xd(e,t,a,n),t=t.sibling}function Xd(e,t,a,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Ot(e,t,a,n),i&2048&&Cl(9,t);break;case 1:Ot(e,t,a,n);break;case 3:Ot(e,t,a,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&yl(e)));break;case 12:if(i&2048){Ot(e,t,a,n),e=t.stateNode;try{var r=t.memoizedProps,f=r.id,x=r.onPostCommit;typeof x=="function"&&x(f,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(S){ye(t,t.return,S)}}else Ot(e,t,a,n);break;case 13:Ot(e,t,a,n);break;case 23:break;case 22:r=t.stateNode,f=t.alternate,t.memoizedState!==null?r._visibility&2?Ot(e,t,a,n):Nl(e,t):r._visibility&2?Ot(e,t,a,n):(r._visibility|=2,Rn(e,t,a,n,(t.subtreeFlags&10256)!==0)),i&2048&&vu(f,t);break;case 24:Ot(e,t,a,n),i&2048&&wu(t.alternate,t);break;default:Ot(e,t,a,n)}}function Rn(e,t,a,n,i){for(i=i&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var r=e,f=t,x=a,S=n,k=f.flags;switch(f.tag){case 0:case 11:case 15:Rn(r,f,x,S,i),Cl(8,f);break;case 23:break;case 22:var N=f.stateNode;f.memoizedState!==null?N._visibility&2?Rn(r,f,x,S,i):Nl(r,f):(N._visibility|=2,Rn(r,f,x,S,i)),i&&k&2048&&vu(f.alternate,f);break;case 24:Rn(r,f,x,S,i),i&&k&2048&&wu(f.alternate,f);break;default:Rn(r,f,x,S,i)}t=t.sibling}}function Nl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:Nl(a,n),i&2048&&vu(n.alternate,n);break;case 24:Nl(a,n),i&2048&&wu(n.alternate,n);break;default:Nl(a,n)}t=t.sibling}}var Bl=8192;function On(e){if(e.subtreeFlags&Bl)for(e=e.child;e!==null;)Qd(e),e=e.sibling}function Qd(e){switch(e.tag){case 26:On(e),e.flags&Bl&&e.memoizedState!==null&&Lm(zt,e.memoizedState,e.memoizedProps);break;case 5:On(e);break;case 3:case 4:var t=zt;zt=hr(e.stateNode.containerInfo),On(e),zt=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Bl,Bl=16777216,On(e),Bl=t):On(e));break;default:On(e)}}function Zd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function _l(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];$e=n,Kd(n,e)}Zd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Vd(e),e=e.sibling}function Vd(e){switch(e.tag){case 0:case 11:case 15:_l(e),e.flags&2048&&ba(9,e,e.return);break;case 3:_l(e);break;case 12:_l(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ar(e)):_l(e);break;default:_l(e)}}function ar(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];$e=n,Kd(n,e)}Zd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ba(8,t,t.return),ar(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ar(t));break;default:ar(t)}e=e.sibling}}function Kd(e,t){for(;$e!==null;){var a=$e;switch(a.tag){case 0:case 11:case 15:ba(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:yl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,$e=n;else e:for(a=e;$e!==null;){n=$e;var i=n.sibling,r=n.return;if($d(n),n===a){$e=null;break e}if(i!==null){i.return=r,$e=i;break e}$e=r}}}var em={getCacheForType:function(e){var t=Qe(Ne),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},tm=typeof WeakMap=="function"?WeakMap:Map,pe=0,Se=null,ne=null,oe=0,he=0,ot=null,wa=!1,Cn=!1,Su=!1,ea=0,ke=0,Sa=0,Fa=0,zu=0,yt=0,Un=0,Ll=null,Ie=null,Eu=!1,ju=0,nr=1/0,lr=null,za=null,Ye=0,Ea=null,Nn=null,Bn=0,Tu=0,Au=null,Jd=null,$l=0,ku=null;function ut(){if((pe&2)!==0&&oe!==0)return oe&-oe;if(R.T!==null){var e=zn;return e!==0?e:Nu()}return ss()}function Wd(){yt===0&&(yt=(oe&536870912)===0||fe?rs():536870912);var e=bt.current;return e!==null&&(e.flags|=32),yt}function ct(e,t,a){(e===Se&&(he===2||he===9)||e.cancelPendingCommit!==null)&&(_n(e,0),ja(e,oe,yt,!1)),nl(e,a),((pe&2)===0||e!==Se)&&(e===Se&&((pe&2)===0&&(Fa|=a),ke===4&&ja(e,oe,yt,!1)),Ct(e))}function Fd(e,t,a){if((pe&6)!==0)throw Error(c(327));var n=!a&&(t&124)===0&&(t&e.expiredLanes)===0||al(e,t),i=n?lm(e,t):Ru(e,t,!0),r=n;do{if(i===0){Cn&&!n&&ja(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!am(a)){i=Ru(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var f=0;else f=e.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){t=f;e:{var x=e;i=Ll;var S=x.current.memoizedState.isDehydrated;if(S&&(_n(x,f).flags|=256),f=Ru(x,f,!1),f!==2){if(Su&&!S){x.errorRecoveryDisabledLanes|=r,Fa|=r,i=4;break e}r=Ie,Ie=i,r!==null&&(Ie===null?Ie=r:Ie.push.apply(Ie,r))}i=f}if(r=!1,i!==2)continue}}if(i===1){_n(e,0),ja(e,t,0,!0);break}e:{switch(n=e,r=i,r){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:ja(n,t,yt,!wa);break e;case 2:Ie=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(i=ju+300-kt(),10<i)){if(ja(n,t,yt,!wa),xi(n,0,!0)!==0)break e;n.timeoutHandle=Tp(Pd.bind(null,n,a,Ie,lr,Eu,t,yt,Fa,Un,wa,r,2,-0,0),i);break e}Pd(n,a,Ie,lr,Eu,t,yt,Fa,Un,wa,r,0,-0,0)}}break}while(!0);Ct(e)}function Pd(e,t,a,n,i,r,f,x,S,k,N,L,M,D){if(e.timeoutHandle=-1,L=t.subtreeFlags,(L&8192||(L&16785408)===16785408)&&(Zl={stylesheets:null,count:0,unsuspend:_m},Qd(t),L=$m(),L!==null)){e.cancelPendingCommit=L(ip.bind(null,e,t,r,a,n,i,f,x,S,N,1,M,D)),ja(e,r,f,!k);return}ip(e,t,r,a,n,i,f,x,S)}function am(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],r=i.getSnapshot;i=i.value;try{if(!nt(r(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ja(e,t,a,n){t&=~zu,t&=~Fa,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var r=31-at(i),f=1<<r;n[r]=-1,i&=~f}a!==0&&us(e,a,t)}function ir(){return(pe&6)===0?(Hl(0),!1):!0}function Mu(){if(ne!==null){if(he===0)var e=ne.return;else e=ne,Zt=Qa=null,Zo(e),Mn=null,Dl=0,e=ne;for(;e!==null;)Rd(e.alternate,e),e=e.return;ne=null}}function _n(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,vm(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Mu(),Se=e,ne=a=Gt(e.current,null),oe=t,he=0,ot=null,wa=!1,Cn=al(e,t),Su=!1,Un=yt=zu=Fa=Sa=ke=0,Ie=Ll=null,Eu=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-at(n),r=1<<i;t|=e[i],n&=~r}return ea=t,Ai(),a}function Id(e,t){ee=null,R.H=Zi,t===wl||t===Bi?(t=mf(),he=3):t===pf?(t=mf(),he=4):he=t===gd?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ot=t,ne===null&&(ke=1,Fi(e,ht(t,e.current)))}function ep(){var e=R.H;return R.H=Zi,e===null?Zi:e}function tp(){var e=R.A;return R.A=em,e}function Du(){ke=4,wa||(oe&4194048)!==oe&&bt.current!==null||(Cn=!0),(Sa&134217727)===0&&(Fa&134217727)===0||Se===null||ja(Se,oe,yt,!1)}function Ru(e,t,a){var n=pe;pe|=2;var i=ep(),r=tp();(Se!==e||oe!==t)&&(lr=null,_n(e,t)),t=!1;var f=ke;e:do try{if(he!==0&&ne!==null){var x=ne,S=ot;switch(he){case 8:Mu(),f=6;break e;case 3:case 2:case 9:case 6:bt.current===null&&(t=!0);var k=he;if(he=0,ot=null,Ln(e,x,S,k),a&&Cn){f=0;break e}break;default:k=he,he=0,ot=null,Ln(e,x,S,k)}}nm(),f=ke;break}catch(N){Id(e,N)}while(!0);return t&&e.shellSuspendCounter++,Zt=Qa=null,pe=n,R.H=i,R.A=r,ne===null&&(Se=null,oe=0,Ai()),f}function nm(){for(;ne!==null;)ap(ne)}function lm(e,t){var a=pe;pe|=2;var n=ep(),i=tp();Se!==e||oe!==t?(lr=null,nr=kt()+500,_n(e,t)):Cn=al(e,t);e:do try{if(he!==0&&ne!==null){t=ne;var r=ot;t:switch(he){case 1:he=0,ot=null,Ln(e,t,r,1);break;case 2:case 9:if(hf(r)){he=0,ot=null,np(t);break}t=function(){he!==2&&he!==9||Se!==e||(he=7),Ct(e)},r.then(t,t);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:hf(r)?(he=0,ot=null,np(t)):(he=0,ot=null,Ln(e,t,r,7));break;case 5:var f=null;switch(ne.tag){case 26:f=ne.memoizedState;case 5:case 27:var x=ne;if(!f||Lp(f)){he=0,ot=null;var S=x.sibling;if(S!==null)ne=S;else{var k=x.return;k!==null?(ne=k,rr(k)):ne=null}break t}}he=0,ot=null,Ln(e,t,r,5);break;case 6:he=0,ot=null,Ln(e,t,r,6);break;case 8:Mu(),ke=6;break e;default:throw Error(c(462))}}im();break}catch(N){Id(e,N)}while(!0);return Zt=Qa=null,R.H=n,R.A=i,pe=a,ne!==null?0:(Se=null,oe=0,Ai(),ke)}function im(){for(;ne!==null&&!A0();)ap(ne)}function ap(e){var t=Md(e.alternate,e,ea);e.memoizedProps=e.pendingProps,t===null?rr(e):ne=t}function np(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=zd(a,t,t.pendingProps,t.type,void 0,oe);break;case 11:t=zd(a,t,t.pendingProps,t.type.render,t.ref,oe);break;case 5:Zo(t);default:Rd(a,t),t=ne=nf(t,ea),t=Md(a,t,ea)}e.memoizedProps=e.pendingProps,t===null?rr(e):ne=t}function Ln(e,t,a,n){Zt=Qa=null,Zo(t),Mn=null,Dl=0;var i=t.return;try{if(Kx(e,i,t,a,oe)){ke=1,Fi(e,ht(a,e.current)),ne=null;return}}catch(r){if(i!==null)throw ne=i,r;ke=1,Fi(e,ht(a,e.current)),ne=null;return}t.flags&32768?(fe||n===1?e=!0:Cn||(oe&536870912)!==0?e=!1:(wa=e=!0,(n===2||n===9||n===3||n===6)&&(n=bt.current,n!==null&&n.tag===13&&(n.flags|=16384))),lp(t,e)):rr(t)}function rr(e){var t=e;do{if((t.flags&32768)!==0){lp(t,wa);return}e=t.return;var a=Wx(t.alternate,t,ea);if(a!==null){ne=a;return}if(t=t.sibling,t!==null){ne=t;return}ne=t=e}while(t!==null);ke===0&&(ke=5)}function lp(e,t){do{var a=Fx(e.alternate,e);if(a!==null){a.flags&=32767,ne=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ne=e;return}ne=e=a}while(e!==null);ke=6,ne=null}function ip(e,t,a,n,i,r,f,x,S){e.cancelPendingCommit=null;do or();while(Ye!==0);if((pe&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(r=t.lanes|t.childLanes,r|=wo,_0(e,a,r,f,x,S),e===Se&&(ne=Se=null,oe=0),Nn=t,Ea=e,Bn=a,Tu=r,Au=i,Jd=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,cm(di,function(){return sp(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=R.T,R.T=null,i=q.p,q.p=2,f=pe,pe|=4;try{Px(e,t,a)}finally{pe=f,q.p=i,R.T=n}}Ye=1,rp(),op(),up()}}function rp(){if(Ye===1){Ye=0;var e=Ea,t=Nn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=R.T,R.T=null;var n=q.p;q.p=2;var i=pe;pe|=4;try{Yd(t,e);var r=Gu,f=Vs(e.containerInfo),x=r.focusedElem,S=r.selectionRange;if(f!==x&&x&&x.ownerDocument&&Zs(x.ownerDocument.documentElement,x)){if(S!==null&&mo(x)){var k=S.start,N=S.end;if(N===void 0&&(N=k),"selectionStart"in x)x.selectionStart=k,x.selectionEnd=Math.min(N,x.value.length);else{var L=x.ownerDocument||document,M=L&&L.defaultView||window;if(M.getSelection){var D=M.getSelection(),J=x.textContent.length,Z=Math.min(S.start,J),be=S.end===void 0?Z:Math.min(S.end,J);!D.extend&&Z>be&&(f=be,be=Z,Z=f);var j=Qs(x,Z),z=Qs(x,be);if(j&&z&&(D.rangeCount!==1||D.anchorNode!==j.node||D.anchorOffset!==j.offset||D.focusNode!==z.node||D.focusOffset!==z.offset)){var T=L.createRange();T.setStart(j.node,j.offset),D.removeAllRanges(),Z>be?(D.addRange(T),D.extend(z.node,z.offset)):(T.setEnd(z.node,z.offset),D.addRange(T))}}}}for(L=[],D=x;D=D.parentNode;)D.nodeType===1&&L.push({element:D,left:D.scrollLeft,top:D.scrollTop});for(typeof x.focus=="function"&&x.focus(),x=0;x<L.length;x++){var B=L[x];B.element.scrollLeft=B.left,B.element.scrollTop=B.top}}yr=!!Yu,Gu=Yu=null}finally{pe=i,q.p=n,R.T=a}}e.current=t,Ye=2}}function op(){if(Ye===2){Ye=0;var e=Ea,t=Nn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=R.T,R.T=null;var n=q.p;q.p=2;var i=pe;pe|=4;try{Ld(e,t.alternate,t)}finally{pe=i,q.p=n,R.T=a}}Ye=3}}function up(){if(Ye===4||Ye===3){Ye=0,k0();var e=Ea,t=Nn,a=Bn,n=Jd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ye=5:(Ye=0,Nn=Ea=null,cp(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(za=null),Kr(a),t=t.stateNode,tt&&typeof tt.onCommitFiberRoot=="function")try{tt.onCommitFiberRoot(tl,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=R.T,i=q.p,q.p=2,R.T=null;try{for(var r=e.onRecoverableError,f=0;f<n.length;f++){var x=n[f];r(x.value,{componentStack:x.stack})}}finally{R.T=t,q.p=i}}(Bn&3)!==0&&or(),Ct(e),i=e.pendingLanes,(a&4194090)!==0&&(i&42)!==0?e===ku?$l++:($l=0,ku=e):$l=0,Hl(0)}}function cp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,yl(t)))}function or(e){return rp(),op(),up(),sp()}function sp(){if(Ye!==5)return!1;var e=Ea,t=Tu;Tu=0;var a=Kr(Bn),n=R.T,i=q.p;try{q.p=32>a?32:a,R.T=null,a=Au,Au=null;var r=Ea,f=Bn;if(Ye=0,Nn=Ea=null,Bn=0,(pe&6)!==0)throw Error(c(331));var x=pe;if(pe|=4,Vd(r.current),Xd(r,r.current,f,a),pe=x,Hl(0,!1),tt&&typeof tt.onPostCommitFiberRoot=="function")try{tt.onPostCommitFiberRoot(tl,r)}catch{}return!0}finally{q.p=i,R.T=n,cp(e,t)}}function fp(e,t,a){t=ht(a,t),t=ru(e.stateNode,t,2),e=ha(e,t,2),e!==null&&(nl(e,2),Ct(e))}function ye(e,t,a){if(e.tag===3)fp(e,e,a);else for(;t!==null;){if(t.tag===3){fp(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(za===null||!za.has(n))){e=ht(a,e),a=xd(2),n=ha(t,a,2),n!==null&&(md(a,n,t,e),nl(n,2),Ct(n));break}}t=t.return}}function Ou(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new tm;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(Su=!0,i.add(a),e=rm.bind(null,e,t,a),t.then(e,e))}function rm(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Se===e&&(oe&a)===a&&(ke===4||ke===3&&(oe&62914560)===oe&&300>kt()-ju?(pe&2)===0&&_n(e,0):zu|=a,Un===oe&&(Un=0)),Ct(e)}function dp(e,t){t===0&&(t=os()),e=yn(e,t),e!==null&&(nl(e,t),Ct(e))}function om(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),dp(e,a)}function um(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(c(314))}n!==null&&n.delete(t),dp(e,a)}function cm(e,t){return Xr(e,t)}var ur=null,$n=null,Cu=!1,cr=!1,Uu=!1,Pa=0;function Ct(e){e!==$n&&e.next===null&&($n===null?ur=$n=e:$n=$n.next=e),cr=!0,Cu||(Cu=!0,fm())}function Hl(e,t){if(!Uu&&cr){Uu=!0;do for(var a=!1,n=ur;n!==null;){if(e!==0){var i=n.pendingLanes;if(i===0)var r=0;else{var f=n.suspendedLanes,x=n.pingedLanes;r=(1<<31-at(42|e)+1)-1,r&=i&~(f&~x),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,mp(n,r))}else r=oe,r=xi(n,n===Se?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||al(n,r)||(a=!0,mp(n,r));n=n.next}while(a);Uu=!1}}function sm(){pp()}function pp(){cr=Cu=!1;var e=0;Pa!==0&&(ym()&&(e=Pa),Pa=0);for(var t=kt(),a=null,n=ur;n!==null;){var i=n.next,r=hp(n,t);r===0?(n.next=null,a===null?ur=i:a.next=i,i===null&&($n=a)):(a=n,(e!==0||(r&3)!==0)&&(cr=!0)),n=i}Hl(e)}function hp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var f=31-at(r),x=1<<f,S=i[f];S===-1?((x&a)===0||(x&n)!==0)&&(i[f]=B0(x,t)):S<=t&&(e.expiredLanes|=x),r&=~x}if(t=Se,a=oe,a=xi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(he===2||he===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Qr(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||al(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Qr(n),Kr(a)){case 2:case 8:a=ls;break;case 32:a=di;break;case 268435456:a=is;break;default:a=di}return n=xp.bind(null,e),a=Xr(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Qr(n),e.callbackPriority=2,e.callbackNode=null,2}function xp(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(or()&&e.callbackNode!==a)return null;var n=oe;return n=xi(e,e===Se?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Fd(e,n,t),hp(e,kt()),e.callbackNode!=null&&e.callbackNode===a?xp.bind(null,e):null)}function mp(e,t){if(or())return null;Fd(e,t,!0)}function fm(){wm(function(){(pe&6)!==0?Xr(ns,sm):pp()})}function Nu(){return Pa===0&&(Pa=rs()),Pa}function gp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:vi(""+e)}function bp(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function dm(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var r=gp((i[Je]||null).action),f=n.submitter;f&&(t=(t=f[Je]||null)?gp(t.formAction):f.getAttribute("formAction"),t!==null&&(r=t,f=null));var x=new Ei("action","action",null,n,i);e.push({event:x,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Pa!==0){var S=f?bp(i,f):new FormData(i);tu(a,{pending:!0,data:S,method:i.method,action:r},null,S)}}else typeof r=="function"&&(x.preventDefault(),S=f?bp(i,f):new FormData(i),tu(a,{pending:!0,data:S,method:i.method,action:r},r,S))},currentTarget:i}]})}}for(var Bu=0;Bu<vo.length;Bu++){var _u=vo[Bu],pm=_u.toLowerCase(),hm=_u[0].toUpperCase()+_u.slice(1);St(pm,"on"+hm)}St(Ws,"onAnimationEnd"),St(Fs,"onAnimationIteration"),St(Ps,"onAnimationStart"),St("dblclick","onDoubleClick"),St("focusin","onFocus"),St("focusout","onBlur"),St(Rx,"onTransitionRun"),St(Ox,"onTransitionStart"),St(Cx,"onTransitionCancel"),St(Is,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Ba("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ba("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ba("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ba("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ql="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ql));function yp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var f=n.length-1;0<=f;f--){var x=n[f],S=x.instance,k=x.currentTarget;if(x=x.listener,S!==r&&i.isPropagationStopped())break e;r=x,i.currentTarget=k;try{r(i)}catch(N){Wi(N)}i.currentTarget=null,r=S}else for(f=0;f<n.length;f++){if(x=n[f],S=x.instance,k=x.currentTarget,x=x.listener,S!==r&&i.isPropagationStopped())break e;r=x,i.currentTarget=k;try{r(i)}catch(N){Wi(N)}i.currentTarget=null,r=S}}}}function le(e,t){var a=t[Jr];a===void 0&&(a=t[Jr]=new Set);var n=e+"__bubble";a.has(n)||(vp(t,e,2,!1),a.add(n))}function Lu(e,t,a){var n=0;t&&(n|=4),vp(a,e,n,t)}var sr="_reactListening"+Math.random().toString(36).slice(2);function $u(e){if(!e[sr]){e[sr]=!0,ds.forEach(function(a){a!=="selectionchange"&&(xm.has(a)||Lu(a,!1,e),Lu(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[sr]||(t[sr]=!0,Lu("selectionchange",!1,t))}}function vp(e,t,a,n){switch(Xp(t)){case 2:var i=Ym;break;case 8:i=Gm;break;default:i=Iu}a=i.bind(null,t,a,e),i=void 0,!ro||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function Hu(e,t,a,n,i){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var f=n.tag;if(f===3||f===4){var x=n.stateNode.containerInfo;if(x===i)break;if(f===4)for(f=n.return;f!==null;){var S=f.tag;if((S===3||S===4)&&f.stateNode.containerInfo===i)return;f=f.return}for(;x!==null;){if(f=rn(x),f===null)return;if(S=f.tag,S===5||S===6||S===26||S===27){n=r=f;continue e}x=x.parentNode}}n=n.return}Ts(function(){var k=r,N=lo(a),L=[];e:{var M=ef.get(e);if(M!==void 0){var D=Ei,J=e;switch(e){case"keypress":if(Si(a)===0)break e;case"keydown":case"keyup":D=cx;break;case"focusin":J="focus",D=so;break;case"focusout":J="blur",D=so;break;case"beforeblur":case"afterblur":D=so;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=Ms;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=F0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=dx;break;case Ws:case Fs:case Ps:D=ex;break;case Is:D=hx;break;case"scroll":case"scrollend":D=J0;break;case"wheel":D=mx;break;case"copy":case"cut":case"paste":D=ax;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Rs;break;case"toggle":case"beforetoggle":D=bx}var Z=(t&4)!==0,be=!Z&&(e==="scroll"||e==="scrollend"),j=Z?M!==null?M+"Capture":null:M;Z=[];for(var z=k,T;z!==null;){var B=z;if(T=B.stateNode,B=B.tag,B!==5&&B!==26&&B!==27||T===null||j===null||(B=rl(z,j),B!=null&&Z.push(Yl(z,B,T))),be)break;z=z.return}0<Z.length&&(M=new D(M,J,null,a,N),L.push({event:M,listeners:Z}))}}if((t&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",M&&a!==no&&(J=a.relatedTarget||a.fromElement)&&(rn(J)||J[ln]))break e;if((D||M)&&(M=N.window===N?N:(M=N.ownerDocument)?M.defaultView||M.parentWindow:window,D?(J=a.relatedTarget||a.toElement,D=k,J=J?rn(J):null,J!==null&&(be=h(J),Z=J.tag,J!==be||Z!==5&&Z!==27&&Z!==6)&&(J=null)):(D=null,J=k),D!==J)){if(Z=Ms,B="onMouseLeave",j="onMouseEnter",z="mouse",(e==="pointerout"||e==="pointerover")&&(Z=Rs,B="onPointerLeave",j="onPointerEnter",z="pointer"),be=D==null?M:il(D),T=J==null?M:il(J),M=new Z(B,z+"leave",D,a,N),M.target=be,M.relatedTarget=T,B=null,rn(N)===k&&(Z=new Z(j,z+"enter",J,a,N),Z.target=T,Z.relatedTarget=be,B=Z),be=B,D&&J)t:{for(Z=D,j=J,z=0,T=Z;T;T=Hn(T))z++;for(T=0,B=j;B;B=Hn(B))T++;for(;0<z-T;)Z=Hn(Z),z--;for(;0<T-z;)j=Hn(j),T--;for(;z--;){if(Z===j||j!==null&&Z===j.alternate)break t;Z=Hn(Z),j=Hn(j)}Z=null}else Z=null;D!==null&&wp(L,M,D,Z,!1),J!==null&&be!==null&&wp(L,be,J,Z,!0)}}e:{if(M=k?il(k):window,D=M.nodeName&&M.nodeName.toLowerCase(),D==="select"||D==="input"&&M.type==="file")var X=$s;else if(_s(M))if(Hs)X=kx;else{X=Tx;var ae=jx}else D=M.nodeName,!D||D.toLowerCase()!=="input"||M.type!=="checkbox"&&M.type!=="radio"?k&&ao(k.elementType)&&(X=$s):X=Ax;if(X&&(X=X(e,k))){Ls(L,X,a,N);break e}ae&&ae(e,M,k),e==="focusout"&&k&&M.type==="number"&&k.memoizedProps.value!=null&&to(M,"number",M.value)}switch(ae=k?il(k):window,e){case"focusin":(_s(ae)||ae.contentEditable==="true")&&(mn=ae,go=k,hl=null);break;case"focusout":hl=go=mn=null;break;case"mousedown":bo=!0;break;case"contextmenu":case"mouseup":case"dragend":bo=!1,Ks(L,a,N);break;case"selectionchange":if(Dx)break;case"keydown":case"keyup":Ks(L,a,N)}var Q;if(po)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else xn?Ns(e,a)&&(K="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(K="onCompositionStart");K&&(Os&&a.locale!=="ko"&&(xn||K!=="onCompositionStart"?K==="onCompositionEnd"&&xn&&(Q=As()):(sa=N,oo="value"in sa?sa.value:sa.textContent,xn=!0)),ae=fr(k,K),0<ae.length&&(K=new Ds(K,e,null,a,N),L.push({event:K,listeners:ae}),Q?K.data=Q:(Q=Bs(a),Q!==null&&(K.data=Q)))),(Q=vx?wx(e,a):Sx(e,a))&&(K=fr(k,"onBeforeInput"),0<K.length&&(ae=new Ds("onBeforeInput","beforeinput",null,a,N),L.push({event:ae,listeners:K}),ae.data=Q)),dm(L,e,k,a,N)}yp(L,t)})}function Yl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function fr(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=rl(e,a),i!=null&&n.unshift(Yl(e,i,r)),i=rl(e,t),i!=null&&n.push(Yl(e,i,r))),e.tag===3)return n;e=e.return}return[]}function Hn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function wp(e,t,a,n,i){for(var r=t._reactName,f=[];a!==null&&a!==n;){var x=a,S=x.alternate,k=x.stateNode;if(x=x.tag,S!==null&&S===n)break;x!==5&&x!==26&&x!==27||k===null||(S=k,i?(k=rl(a,r),k!=null&&f.unshift(Yl(a,k,S))):i||(k=rl(a,r),k!=null&&f.push(Yl(a,k,S)))),a=a.return}f.length!==0&&e.push({event:t,listeners:f})}var mm=/\r\n?/g,gm=/\u0000|\uFFFD/g;function Sp(e){return(typeof e=="string"?e:""+e).replace(mm,`
`).replace(gm,"")}function zp(e,t){return t=Sp(t),Sp(e)===t}function dr(){}function ge(e,t,a,n,i,r){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||dn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&dn(e,""+n);break;case"className":gi(e,"class",n);break;case"tabIndex":gi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":gi(e,a,n);break;case"style":Es(e,n,r);break;case"data":if(t!=="object"){gi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=vi(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&ge(e,t,"name",i.name,i,null),ge(e,t,"formEncType",i.formEncType,i,null),ge(e,t,"formMethod",i.formMethod,i,null),ge(e,t,"formTarget",i.formTarget,i,null)):(ge(e,t,"encType",i.encType,i,null),ge(e,t,"method",i.method,i,null),ge(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=vi(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=dr);break;case"onScroll":n!=null&&le("scroll",e);break;case"onScrollEnd":n!=null&&le("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=vi(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":le("beforetoggle",e),le("toggle",e),mi(e,"popover",n);break;case"xlinkActuate":qt(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":qt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":qt(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":qt(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":qt(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":qt(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":qt(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":qt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":qt(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":mi(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=V0.get(a)||a,mi(e,a,n))}}function qu(e,t,a,n,i,r){switch(a){case"style":Es(e,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof n=="string"?dn(e,n):(typeof n=="number"||typeof n=="bigint")&&dn(e,""+n);break;case"onScroll":n!=null&&le("scroll",e);break;case"onScrollEnd":n!=null&&le("scrollend",e);break;case"onClick":n!=null&&(e.onclick=dr);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ps.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),r=e[Je]||null,r=r!=null?r[a]:null,typeof r=="function"&&e.removeEventListener(t,r,i),typeof n=="function")){typeof r!="function"&&r!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,i);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):mi(e,a,n)}}}function Ge(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var n=!1,i=!1,r;for(r in a)if(a.hasOwnProperty(r)){var f=a[r];if(f!=null)switch(r){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ge(e,t,r,f,a,null)}}i&&ge(e,t,"srcSet",a.srcSet,a,null),n&&ge(e,t,"src",a.src,a,null);return;case"input":le("invalid",e);var x=r=f=i=null,S=null,k=null;for(n in a)if(a.hasOwnProperty(n)){var N=a[n];if(N!=null)switch(n){case"name":i=N;break;case"type":f=N;break;case"checked":S=N;break;case"defaultChecked":k=N;break;case"value":r=N;break;case"defaultValue":x=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(c(137,t));break;default:ge(e,t,n,N,a,null)}}vs(e,r,x,S,k,f,i,!1),bi(e);return;case"select":le("invalid",e),n=f=r=null;for(i in a)if(a.hasOwnProperty(i)&&(x=a[i],x!=null))switch(i){case"value":r=x;break;case"defaultValue":f=x;break;case"multiple":n=x;default:ge(e,t,i,x,a,null)}t=r,a=f,e.multiple=!!n,t!=null?fn(e,!!n,t,!1):a!=null&&fn(e,!!n,a,!0);return;case"textarea":le("invalid",e),r=i=n=null;for(f in a)if(a.hasOwnProperty(f)&&(x=a[f],x!=null))switch(f){case"value":n=x;break;case"defaultValue":i=x;break;case"children":r=x;break;case"dangerouslySetInnerHTML":if(x!=null)throw Error(c(91));break;default:ge(e,t,f,x,a,null)}Ss(e,n,i,r),bi(e);return;case"option":for(S in a)if(a.hasOwnProperty(S)&&(n=a[S],n!=null))switch(S){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ge(e,t,S,n,a,null)}return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(n=0;n<ql.length;n++)le(ql[n],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(k in a)if(a.hasOwnProperty(k)&&(n=a[k],n!=null))switch(k){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ge(e,t,k,n,a,null)}return;default:if(ao(t)){for(N in a)a.hasOwnProperty(N)&&(n=a[N],n!==void 0&&qu(e,t,N,n,a,void 0));return}}for(x in a)a.hasOwnProperty(x)&&(n=a[x],n!=null&&ge(e,t,x,n,a,null))}function bm(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,f=null,x=null,S=null,k=null,N=null;for(D in a){var L=a[D];if(a.hasOwnProperty(D)&&L!=null)switch(D){case"checked":break;case"value":break;case"defaultValue":S=L;default:n.hasOwnProperty(D)||ge(e,t,D,null,n,L)}}for(var M in n){var D=n[M];if(L=a[M],n.hasOwnProperty(M)&&(D!=null||L!=null))switch(M){case"type":r=D;break;case"name":i=D;break;case"checked":k=D;break;case"defaultChecked":N=D;break;case"value":f=D;break;case"defaultValue":x=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(c(137,t));break;default:D!==L&&ge(e,t,M,D,n,L)}}eo(e,f,x,S,k,N,r,i);return;case"select":D=f=x=M=null;for(r in a)if(S=a[r],a.hasOwnProperty(r)&&S!=null)switch(r){case"value":break;case"multiple":D=S;default:n.hasOwnProperty(r)||ge(e,t,r,null,n,S)}for(i in n)if(r=n[i],S=a[i],n.hasOwnProperty(i)&&(r!=null||S!=null))switch(i){case"value":M=r;break;case"defaultValue":x=r;break;case"multiple":f=r;default:r!==S&&ge(e,t,i,r,n,S)}t=x,a=f,n=D,M!=null?fn(e,!!a,M,!1):!!n!=!!a&&(t!=null?fn(e,!!a,t,!0):fn(e,!!a,a?[]:"",!1));return;case"textarea":D=M=null;for(x in a)if(i=a[x],a.hasOwnProperty(x)&&i!=null&&!n.hasOwnProperty(x))switch(x){case"value":break;case"children":break;default:ge(e,t,x,null,n,i)}for(f in n)if(i=n[f],r=a[f],n.hasOwnProperty(f)&&(i!=null||r!=null))switch(f){case"value":M=i;break;case"defaultValue":D=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==r&&ge(e,t,f,i,n,r)}ws(e,M,D);return;case"option":for(var J in a)if(M=a[J],a.hasOwnProperty(J)&&M!=null&&!n.hasOwnProperty(J))switch(J){case"selected":e.selected=!1;break;default:ge(e,t,J,null,n,M)}for(S in n)if(M=n[S],D=a[S],n.hasOwnProperty(S)&&M!==D&&(M!=null||D!=null))switch(S){case"selected":e.selected=M&&typeof M!="function"&&typeof M!="symbol";break;default:ge(e,t,S,M,n,D)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Z in a)M=a[Z],a.hasOwnProperty(Z)&&M!=null&&!n.hasOwnProperty(Z)&&ge(e,t,Z,null,n,M);for(k in n)if(M=n[k],D=a[k],n.hasOwnProperty(k)&&M!==D&&(M!=null||D!=null))switch(k){case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(c(137,t));break;default:ge(e,t,k,M,n,D)}return;default:if(ao(t)){for(var be in a)M=a[be],a.hasOwnProperty(be)&&M!==void 0&&!n.hasOwnProperty(be)&&qu(e,t,be,void 0,n,M);for(N in n)M=n[N],D=a[N],!n.hasOwnProperty(N)||M===D||M===void 0&&D===void 0||qu(e,t,N,M,n,D);return}}for(var j in a)M=a[j],a.hasOwnProperty(j)&&M!=null&&!n.hasOwnProperty(j)&&ge(e,t,j,null,n,M);for(L in n)M=n[L],D=a[L],!n.hasOwnProperty(L)||M===D||M==null&&D==null||ge(e,t,L,M,n,D)}var Yu=null,Gu=null;function pr(e){return e.nodeType===9?e:e.ownerDocument}function Ep(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Xu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Qu=null;function ym(){var e=window.event;return e&&e.type==="popstate"?e===Qu?!1:(Qu=e,!0):(Qu=null,!1)}var Tp=typeof setTimeout=="function"?setTimeout:void 0,vm=typeof clearTimeout=="function"?clearTimeout:void 0,Ap=typeof Promise=="function"?Promise:void 0,wm=typeof queueMicrotask=="function"?queueMicrotask:typeof Ap<"u"?function(e){return Ap.resolve(null).then(e).catch(Sm)}:Tp;function Sm(e){setTimeout(function(){throw e})}function Ta(e){return e==="head"}function kp(e,t){var a=t,n=0,i=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(0<n&&8>n){a=n;var f=e.ownerDocument;if(a&1&&Gl(f.documentElement),a&2&&Gl(f.body),a&4)for(a=f.head,Gl(a),f=a.firstChild;f;){var x=f.nextSibling,S=f.nodeName;f[ll]||S==="SCRIPT"||S==="STYLE"||S==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}if(i===0){e.removeChild(r),Fl(t);return}i--}else a==="$"||a==="$?"||a==="$!"?i++:n=a.charCodeAt(0)-48;else n=0;a=r}while(a);Fl(t)}function Zu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Zu(a),Wr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function zm(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[ll])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Et(e.nextSibling),e===null)break}return null}function Em(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Et(e.nextSibling),e===null))return null;return e}function Vu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function jm(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Et(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Ku=null;function Mp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function Dp(e,t,a){switch(t=pr(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Gl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wr(e)}var vt=new Map,Rp=new Set;function hr(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ta=q.d;q.d={f:Tm,r:Am,D:km,C:Mm,L:Dm,m:Rm,X:Cm,S:Om,M:Um};function Tm(){var e=ta.f(),t=ir();return e||t}function Am(e){var t=on(e);t!==null&&t.tag===5&&t.type==="form"?Ff(t):ta.r(e)}var qn=typeof document>"u"?null:document;function Op(e,t,a){var n=qn;if(n&&typeof t=="string"&&t){var i=pt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Rp.has(i)||(Rp.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),Ge(t,"link",e),_e(t),n.head.appendChild(t)))}}function km(e){ta.D(e),Op("dns-prefetch",e,null)}function Mm(e,t){ta.C(e,t),Op("preconnect",e,t)}function Dm(e,t,a){ta.L(e,t,a);var n=qn;if(n&&e&&t){var i='link[rel="preload"][as="'+pt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+pt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+pt(a.imageSizes)+'"]')):i+='[href="'+pt(e)+'"]';var r=i;switch(t){case"style":r=Yn(e);break;case"script":r=Gn(e)}vt.has(r)||(e=b({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),vt.set(r,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(Xl(r))||t==="script"&&n.querySelector(Ql(r))||(t=n.createElement("link"),Ge(t,"link",e),_e(t),n.head.appendChild(t)))}}function Rm(e,t){ta.m(e,t);var a=qn;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+pt(n)+'"][href="'+pt(e)+'"]',r=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Gn(e)}if(!vt.has(r)&&(e=b({rel:"modulepreload",href:e},t),vt.set(r,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ql(r)))return}n=a.createElement("link"),Ge(n,"link",e),_e(n),a.head.appendChild(n)}}}function Om(e,t,a){ta.S(e,t,a);var n=qn;if(n&&e){var i=un(n).hoistableStyles,r=Yn(e);t=t||"default";var f=i.get(r);if(!f){var x={loading:0,preload:null};if(f=n.querySelector(Xl(r)))x.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":t},a),(a=vt.get(r))&&Ju(e,a);var S=f=n.createElement("link");_e(S),Ge(S,"link",e),S._p=new Promise(function(k,N){S.onload=k,S.onerror=N}),S.addEventListener("load",function(){x.loading|=1}),S.addEventListener("error",function(){x.loading|=2}),x.loading|=4,xr(f,t,n)}f={type:"stylesheet",instance:f,count:1,state:x},i.set(r,f)}}}function Cm(e,t){ta.X(e,t);var a=qn;if(a&&e){var n=un(a).hoistableScripts,i=Gn(e),r=n.get(i);r||(r=a.querySelector(Ql(i)),r||(e=b({src:e,async:!0},t),(t=vt.get(i))&&Wu(e,t),r=a.createElement("script"),_e(r),Ge(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function Um(e,t){ta.M(e,t);var a=qn;if(a&&e){var n=un(a).hoistableScripts,i=Gn(e),r=n.get(i);r||(r=a.querySelector(Ql(i)),r||(e=b({src:e,async:!0,type:"module"},t),(t=vt.get(i))&&Wu(e,t),r=a.createElement("script"),_e(r),Ge(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function Cp(e,t,a,n){var i=(i=oa.current)?hr(i):null;if(!i)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Yn(a.href),a=un(i).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Yn(a.href);var r=un(i).hoistableStyles,f=r.get(e);if(f||(i=i.ownerDocument||i,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,f),(r=i.querySelector(Xl(e)))&&!r._p&&(f.instance=r,f.state.loading=5),vt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},vt.set(e,a),r||Nm(i,e,a,f.state))),t&&n===null)throw Error(c(528,""));return f}if(t&&n!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Gn(a),a=un(i).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Yn(e){return'href="'+pt(e)+'"'}function Xl(e){return'link[rel="stylesheet"]['+e+"]"}function Up(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function Nm(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Ge(t,"link",a),_e(t),e.head.appendChild(t))}function Gn(e){return'[src="'+pt(e)+'"]'}function Ql(e){return"script[async]"+e}function Np(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+pt(a.href)+'"]');if(n)return t.instance=n,_e(n),n;var i=b({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),_e(n),Ge(n,"style",i),xr(n,a.precedence,e),t.instance=n;case"stylesheet":i=Yn(a.href);var r=e.querySelector(Xl(i));if(r)return t.state.loading|=4,t.instance=r,_e(r),r;n=Up(a),(i=vt.get(i))&&Ju(n,i),r=(e.ownerDocument||e).createElement("link"),_e(r);var f=r;return f._p=new Promise(function(x,S){f.onload=x,f.onerror=S}),Ge(r,"link",n),t.state.loading|=4,xr(r,a.precedence,e),t.instance=r;case"script":return r=Gn(a.src),(i=e.querySelector(Ql(r)))?(t.instance=i,_e(i),i):(n=a,(i=vt.get(r))&&(n=b({},a),Wu(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),_e(i),Ge(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,xr(n,a.precedence,e));return t.instance}function xr(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,r=i,f=0;f<n.length;f++){var x=n[f];if(x.dataset.precedence===t)r=x;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Ju(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Wu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var mr=null;function Bp(e,t,a){if(mr===null){var n=new Map,i=mr=new Map;i.set(a,n)}else i=mr,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var r=a[i];if(!(r[ll]||r[Xe]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var f=r.getAttribute(t)||"";f=e+f;var x=n.get(f);x?x.push(r):n.set(f,[r])}}return n}function _p(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Bm(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Lp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Zl=null;function _m(){}function Lm(e,t,a){if(Zl===null)throw Error(c(475));var n=Zl;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=Yn(a.href),r=e.querySelector(Xl(i));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=gr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,_e(r);return}r=e.ownerDocument||e,a=Up(a),(i=vt.get(i))&&Ju(a,i),r=r.createElement("link"),_e(r);var f=r;f._p=new Promise(function(x,S){f.onload=x,f.onerror=S}),Ge(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=gr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}function $m(){if(Zl===null)throw Error(c(475));var e=Zl;return e.stylesheets&&e.count===0&&Fu(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&Fu(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function gr(){if(this.count--,this.count===0){if(this.stylesheets)Fu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var br=null;function Fu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,br=new Map,t.forEach(Hm,e),br=null,gr.call(e))}function Hm(e,t){if(!(t.state.loading&4)){var a=br.get(e);if(a)var n=a.get(null);else{a=new Map,br.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var f=i[r];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(a.set(f.dataset.precedence,f),n=f)}n&&a.set(null,n)}i=t.instance,f=i.getAttribute("data-precedence"),r=a.get(f)||n,r===n&&a.set(null,i),a.set(f,i),this.count++,n=gr.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Vl={$$typeof:Y,Provider:null,Consumer:null,_currentValue:G,_currentValue2:G,_threadCount:0};function qm(e,t,a,n,i,r,f,x){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Zr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zr(0),this.hiddenUpdates=Zr(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=x,this.incompleteTransitions=new Map}function $p(e,t,a,n,i,r,f,x,S,k,N,L){return e=new qm(e,t,a,f,x,S,k,L),t=1,r===!0&&(t|=24),r=lt(3,null,null,t),e.current=r,r.stateNode=e,t=Oo(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},Bo(r),e}function Hp(e){return e?(e=vn,e):vn}function qp(e,t,a,n,i,r){i=Hp(i),n.context===null?n.context=i:n.pendingContext=i,n=pa(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=ha(e,n,t),a!==null&&(ct(a,e,t),zl(a,e,t))}function Yp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Pu(e,t){Yp(e,t),(e=e.alternate)&&Yp(e,t)}function Gp(e){if(e.tag===13){var t=yn(e,67108864);t!==null&&ct(t,e,67108864),Pu(e,67108864)}}var yr=!0;function Ym(e,t,a,n){var i=R.T;R.T=null;var r=q.p;try{q.p=2,Iu(e,t,a,n)}finally{q.p=r,R.T=i}}function Gm(e,t,a,n){var i=R.T;R.T=null;var r=q.p;try{q.p=8,Iu(e,t,a,n)}finally{q.p=r,R.T=i}}function Iu(e,t,a,n){if(yr){var i=ec(n);if(i===null)Hu(e,t,n,vr,a),Qp(e,n);else if(Qm(i,e,t,a,n))n.stopPropagation();else if(Qp(e,n),t&4&&-1<Xm.indexOf(e)){for(;i!==null;){var r=on(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var f=Na(r.pendingLanes);if(f!==0){var x=r;for(x.pendingLanes|=2,x.entangledLanes|=2;f;){var S=1<<31-at(f);x.entanglements[1]|=S,f&=~S}Ct(r),(pe&6)===0&&(nr=kt()+500,Hl(0))}}break;case 13:x=yn(r,2),x!==null&&ct(x,r,2),ir(),Pu(r,2)}if(r=ec(n),r===null&&Hu(e,t,n,vr,a),r===i)break;i=r}i!==null&&n.stopPropagation()}else Hu(e,t,n,null,a)}}function ec(e){return e=lo(e),tc(e)}var vr=null;function tc(e){if(vr=null,e=rn(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return vr=e,null}function Xp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(M0()){case ns:return 2;case ls:return 8;case di:case D0:return 32;case is:return 268435456;default:return 32}default:return 32}}var ac=!1,Aa=null,ka=null,Ma=null,Kl=new Map,Jl=new Map,Da=[],Xm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qp(e,t){switch(e){case"focusin":case"focusout":Aa=null;break;case"dragenter":case"dragleave":ka=null;break;case"mouseover":case"mouseout":Ma=null;break;case"pointerover":case"pointerout":Kl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jl.delete(t.pointerId)}}function Wl(e,t,a,n,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[i]},t!==null&&(t=on(t),t!==null&&Gp(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Qm(e,t,a,n,i){switch(t){case"focusin":return Aa=Wl(Aa,e,t,a,n,i),!0;case"dragenter":return ka=Wl(ka,e,t,a,n,i),!0;case"mouseover":return Ma=Wl(Ma,e,t,a,n,i),!0;case"pointerover":var r=i.pointerId;return Kl.set(r,Wl(Kl.get(r)||null,e,t,a,n,i)),!0;case"gotpointercapture":return r=i.pointerId,Jl.set(r,Wl(Jl.get(r)||null,e,t,a,n,i)),!0}return!1}function Zp(e){var t=rn(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,L0(e.priority,function(){if(a.tag===13){var n=ut();n=Vr(n);var i=yn(a,n);i!==null&&ct(i,a,n),Pu(a,n)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=ec(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);no=n,a.target.dispatchEvent(n),no=null}else return t=on(a),t!==null&&Gp(t),e.blockedOn=a,!1;t.shift()}return!0}function Vp(e,t,a){wr(e)&&a.delete(t)}function Zm(){ac=!1,Aa!==null&&wr(Aa)&&(Aa=null),ka!==null&&wr(ka)&&(ka=null),Ma!==null&&wr(Ma)&&(Ma=null),Kl.forEach(Vp),Jl.forEach(Vp)}function Sr(e,t){e.blockedOn===t&&(e.blockedOn=null,ac||(ac=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,Zm)))}var zr=null;function Kp(e){zr!==e&&(zr=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){zr===e&&(zr=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(tc(n||a)===null)continue;break}var r=on(a);r!==null&&(e.splice(t,3),t-=3,tu(r,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Fl(e){function t(S){return Sr(S,e)}Aa!==null&&Sr(Aa,e),ka!==null&&Sr(ka,e),Ma!==null&&Sr(Ma,e),Kl.forEach(t),Jl.forEach(t);for(var a=0;a<Da.length;a++){var n=Da[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Da.length&&(a=Da[0],a.blockedOn===null);)Zp(a),a.blockedOn===null&&Da.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],r=a[n+1],f=i[Je]||null;if(typeof r=="function")f||Kp(a);else if(f){var x=null;if(r&&r.hasAttribute("formAction")){if(i=r,f=r[Je]||null)x=f.formAction;else if(tc(i)!==null)continue}else x=f.action;typeof x=="function"?a[n+1]=x:(a.splice(n,3),n-=3),Kp(a)}}}function nc(e){this._internalRoot=e}Er.prototype.render=nc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,n=ut();qp(a,n,e,t,null,null)},Er.prototype.unmount=nc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;qp(e.current,2,null,e,null,null),ir(),t[ln]=null}};function Er(e){this._internalRoot=e}Er.prototype.unstable_scheduleHydration=function(e){if(e){var t=ss();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Da.length&&t!==0&&t<Da[a].priority;a++);Da.splice(a,0,e),a===0&&Zp(e)}};var Jp=o.version;if(Jp!=="19.1.1")throw Error(c(527,Jp,"19.1.1"));q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=w(t),e=e!==null?m(e):null,e=e===null?null:e.stateNode,e};var Vm={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var jr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!jr.isDisabled&&jr.supportsFiber)try{tl=jr.inject(Vm),tt=jr}catch{}}return ei.createRoot=function(e,t){if(!d(e))throw Error(c(299));var a=!1,n="",i=fd,r=dd,f=pd,x=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(x=t.unstable_transitionCallbacks)),t=$p(e,1,!1,null,null,a,n,i,r,f,x,null),e[ln]=t.current,$u(e),new nc(t)},ei.hydrateRoot=function(e,t,a){if(!d(e))throw Error(c(299));var n=!1,i="",r=fd,f=dd,x=pd,S=null,k=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(f=a.onCaughtError),a.onRecoverableError!==void 0&&(x=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(S=a.unstable_transitionCallbacks),a.formState!==void 0&&(k=a.formState)),t=$p(e,1,!0,t,a??null,n,i,r,f,x,S,k),t.context=Hp(null),a=t.current,n=ut(),n=Vr(n),i=pa(n),i.callback=null,ha(a,i,n),a=n,t.current.lanes=a,nl(t,a),Ct(t),e[ln]=t.current,$u(e),new Er(t)},ei.version="19.1.1",ei}var ah;function yg(){if(ah)return oc.exports;ah=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch{}}return l(),oc.exports=bg(),oc.exports}var vg=yg();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var nh="popstate";function wg(l={}){function o(c,d){let{pathname:h,search:g,hash:v}=c.location;return zc("",{pathname:h,search:g,hash:v},d.state&&d.state.usr||null,d.state&&d.state.key||"default")}function u(c,d){return typeof d=="string"?d:ri(d)}return zg(o,u,null,l)}function je(l,o){if(l===!1||l===null||typeof l>"u")throw new Error(o)}function jt(l,o){if(!l)try{throw new Error(o)}catch{}}function Sg(){return Math.random().toString(36).substring(2,10)}function lh(l,o){return{usr:l.state,key:l.key,idx:o}}function zc(l,o,u=null,c){return{pathname:typeof l=="string"?l:l.pathname,search:"",hash:"",...typeof o=="string"?Wn(o):o,state:u,key:o&&o.key||c||Sg()}}function ri({pathname:l="/",search:o="",hash:u=""}){return o&&o!=="?"&&(l+=o.charAt(0)==="?"?o:"?"+o),u&&u!=="#"&&(l+=u.charAt(0)==="#"?u:"#"+u),l}function Wn(l){let o={};if(l){let u=l.indexOf("#");u>=0&&(o.hash=l.substring(u),l=l.substring(0,u));let c=l.indexOf("?");c>=0&&(o.search=l.substring(c),l=l.substring(0,c)),l&&(o.pathname=l)}return o}function zg(l,o,u,c={}){let{window:d=document.defaultView,v5Compat:h=!1}=c,g=d.history,v="POP",w=null,m=b();m==null&&(m=0,g.replaceState({...g.state,idx:m},""));function b(){return(g.state||{idx:null}).idx}function E(){v="POP";let C=b(),_=C==null?null:C-m;m=C,w&&w({action:v,location:$.location,delta:_})}function A(C,_){v="PUSH";let H=zc($.location,C,_);m=b()+1;let Y=lh(H,m),V=$.createHref(H);try{g.pushState(Y,"",V)}catch(P){if(P instanceof DOMException&&P.name==="DataCloneError")throw P;d.location.assign(V)}h&&w&&w({action:v,location:$.location,delta:1})}function O(C,_){v="REPLACE";let H=zc($.location,C,_);m=b();let Y=lh(H,m),V=$.createHref(H);g.replaceState(Y,"",V),h&&w&&w({action:v,location:$.location,delta:0})}function U(C){return Eg(C)}let $={get action(){return v},get location(){return l(d,g)},listen(C){if(w)throw new Error("A history only accepts one active listener");return d.addEventListener(nh,E),w=C,()=>{d.removeEventListener(nh,E),w=null}},createHref(C){return o(d,C)},createURL:U,encodeLocation(C){let _=U(C);return{pathname:_.pathname,search:_.search,hash:_.hash}},push:A,replace:O,go(C){return g.go(C)}};return $}function Eg(l,o=!1){let u="http://localhost";typeof window<"u"&&(u=window.location.origin!=="null"?window.location.origin:window.location.href),je(u,"No window.location.(origin|href) available to create URL");let c=typeof l=="string"?l:ri(l);return c=c.replace(/ $/,"%20"),!o&&c.startsWith("//")&&(c=u+c),new URL(c,u)}function Nh(l,o,u="/"){return jg(l,o,u,!1)}function jg(l,o,u,c){let d=typeof o=="string"?Wn(o):o,h=ia(d.pathname||"/",u);if(h==null)return null;let g=Bh(l);Tg(g);let v=null;for(let w=0;v==null&&w<g.length;++w){let m=_g(h);v=Ng(g[w],m,c)}return v}function Bh(l,o=[],u=[],c="",d=!1){let h=(g,v,w=d,m)=>{let b={relativePath:m===void 0?g.path||"":m,caseSensitive:g.caseSensitive===!0,childrenIndex:v,route:g};if(b.relativePath.startsWith("/")){if(!b.relativePath.startsWith(c)&&w)return;je(b.relativePath.startsWith(c),`Absolute route path "${b.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),b.relativePath=b.relativePath.slice(c.length)}let E=na([c,b.relativePath]),A=u.concat(b);g.children&&g.children.length>0&&(je(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${E}".`),Bh(g.children,o,A,E,w)),!(g.path==null&&!g.index)&&o.push({path:E,score:Cg(E,g.index),routesMeta:A})};return l.forEach((g,v)=>{if(g.path===""||!g.path?.includes("?"))h(g,v);else for(let w of _h(g.path))h(g,v,!0,w)}),o}function _h(l){let o=l.split("/");if(o.length===0)return[];let[u,...c]=o,d=u.endsWith("?"),h=u.replace(/\?$/,"");if(c.length===0)return d?[h,""]:[h];let g=_h(c.join("/")),v=[];return v.push(...g.map(w=>w===""?h:[h,w].join("/"))),d&&v.push(...g),v.map(w=>l.startsWith("/")&&w===""?"/":w)}function Tg(l){l.sort((o,u)=>o.score!==u.score?u.score-o.score:Ug(o.routesMeta.map(c=>c.childrenIndex),u.routesMeta.map(c=>c.childrenIndex)))}var Ag=/^:[\w-]+$/,kg=3,Mg=2,Dg=1,Rg=10,Og=-2,ih=l=>l==="*";function Cg(l,o){let u=l.split("/"),c=u.length;return u.some(ih)&&(c+=Og),o&&(c+=Mg),u.filter(d=>!ih(d)).reduce((d,h)=>d+(Ag.test(h)?kg:h===""?Dg:Rg),c)}function Ug(l,o){return l.length===o.length&&l.slice(0,-1).every((c,d)=>c===o[d])?l[l.length-1]-o[o.length-1]:0}function Ng(l,o,u=!1){let{routesMeta:c}=l,d={},h="/",g=[];for(let v=0;v<c.length;++v){let w=c[v],m=v===c.length-1,b=h==="/"?o:o.slice(h.length)||"/",E=Cr({path:w.relativePath,caseSensitive:w.caseSensitive,end:m},b),A=w.route;if(!E&&m&&u&&!c[c.length-1].route.index&&(E=Cr({path:w.relativePath,caseSensitive:w.caseSensitive,end:!1},b)),!E)return null;Object.assign(d,E.params),g.push({params:d,pathname:na([h,E.pathname]),pathnameBase:qg(na([h,E.pathnameBase])),route:A}),E.pathnameBase!=="/"&&(h=na([h,E.pathnameBase]))}return g}function Cr(l,o){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[u,c]=Bg(l.path,l.caseSensitive,l.end),d=o.match(u);if(!d)return null;let h=d[0],g=h.replace(/(.)\/+$/,"$1"),v=d.slice(1);return{params:c.reduce((m,{paramName:b,isOptional:E},A)=>{if(b==="*"){let U=v[A]||"";g=h.slice(0,h.length-U.length).replace(/(.)\/+$/,"$1")}const O=v[A];return E&&!O?m[b]=void 0:m[b]=(O||"").replace(/%2F/g,"/"),m},{}),pathname:h,pathnameBase:g,pattern:l}}function Bg(l,o=!1,u=!0){jt(l==="*"||!l.endsWith("*")||l.endsWith("/*"),`Route path "${l}" will be treated as if it were "${l.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${l.replace(/\*$/,"/*")}".`);let c=[],d="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,v,w)=>(c.push({paramName:v,isOptional:w!=null}),w?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return l.endsWith("*")?(c.push({paramName:"*"}),d+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):u?d+="\\/*$":l!==""&&l!=="/"&&(d+="(?:(?=\\/|$))"),[new RegExp(d,o?void 0:"i"),c]}function _g(l){try{return l.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return jt(!1,`The URL path "${l}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),l}}function ia(l,o){if(o==="/")return l;if(!l.toLowerCase().startsWith(o.toLowerCase()))return null;let u=o.endsWith("/")?o.length-1:o.length,c=l.charAt(u);return c&&c!=="/"?null:l.slice(u)||"/"}function Lg(l,o="/"){let{pathname:u,search:c="",hash:d=""}=typeof l=="string"?Wn(l):l;return{pathname:u?u.startsWith("/")?u:$g(u,o):o,search:Yg(c),hash:Gg(d)}}function $g(l,o){let u=o.replace(/\/+$/,"").split("/");return l.split("/").forEach(d=>{d===".."?u.length>1&&u.pop():d!=="."&&u.push(d)}),u.length>1?u.join("/"):"/"}function sc(l,o,u,c){return`Cannot include a '${l}' character in a manually specified \`to.${o}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${u}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Hg(l){return l.filter((o,u)=>u===0||o.route.path&&o.route.path.length>0)}function Bc(l){let o=Hg(l);return o.map((u,c)=>c===o.length-1?u.pathname:u.pathnameBase)}function _c(l,o,u,c=!1){let d;typeof l=="string"?d=Wn(l):(d={...l},je(!d.pathname||!d.pathname.includes("?"),sc("?","pathname","search",d)),je(!d.pathname||!d.pathname.includes("#"),sc("#","pathname","hash",d)),je(!d.search||!d.search.includes("#"),sc("#","search","hash",d)));let h=l===""||d.pathname==="",g=h?"/":d.pathname,v;if(g==null)v=u;else{let E=o.length-1;if(!c&&g.startsWith("..")){let A=g.split("/");for(;A[0]==="..";)A.shift(),E-=1;d.pathname=A.join("/")}v=E>=0?o[E]:"/"}let w=Lg(d,v),m=g&&g!=="/"&&g.endsWith("/"),b=(h||g===".")&&u.endsWith("/");return!w.pathname.endsWith("/")&&(m||b)&&(w.pathname+="/"),w}var na=l=>l.join("/").replace(/\/\/+/g,"/"),qg=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),Yg=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,Gg=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l;function Xg(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}var Lh=["POST","PUT","PATCH","DELETE"];new Set(Lh);var Qg=["GET",...Lh];new Set(Qg);var Fn=y.createContext(null);Fn.displayName="DataRouter";var Lr=y.createContext(null);Lr.displayName="DataRouterState";y.createContext(!1);var $h=y.createContext({isTransitioning:!1});$h.displayName="ViewTransition";var Zg=y.createContext(new Map);Zg.displayName="Fetchers";var Vg=y.createContext(null);Vg.displayName="Await";var Tt=y.createContext(null);Tt.displayName="Navigation";var oi=y.createContext(null);oi.displayName="Location";var Ht=y.createContext({outlet:null,matches:[],isDataRoute:!1});Ht.displayName="Route";var Lc=y.createContext(null);Lc.displayName="RouteError";function Kg(l,{relative:o}={}){je(Pn(),"useHref() may be used only in the context of a <Router> component.");let{basename:u,navigator:c}=y.useContext(Tt),{hash:d,pathname:h,search:g}=ui(l,{relative:o}),v=h;return u!=="/"&&(v=h==="/"?u:na([u,h])),c.createHref({pathname:v,search:g,hash:d})}function Pn(){return y.useContext(oi)!=null}function Ua(){return je(Pn(),"useLocation() may be used only in the context of a <Router> component."),y.useContext(oi).location}var Hh="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function qh(l){y.useContext(Tt).static||y.useLayoutEffect(l)}function Yh(){let{isDataRoute:l}=y.useContext(Ht);return l?ob():Jg()}function Jg(){je(Pn(),"useNavigate() may be used only in the context of a <Router> component.");let l=y.useContext(Fn),{basename:o,navigator:u}=y.useContext(Tt),{matches:c}=y.useContext(Ht),{pathname:d}=Ua(),h=JSON.stringify(Bc(c)),g=y.useRef(!1);return qh(()=>{g.current=!0}),y.useCallback((w,m={})=>{if(jt(g.current,Hh),!g.current)return;if(typeof w=="number"){u.go(w);return}let b=_c(w,JSON.parse(h),d,m.relative==="path");l==null&&o!=="/"&&(b.pathname=b.pathname==="/"?o:na([o,b.pathname])),(m.replace?u.replace:u.push)(b,m.state,m)},[o,u,h,d,l])}y.createContext(null);function ui(l,{relative:o}={}){let{matches:u}=y.useContext(Ht),{pathname:c}=Ua(),d=JSON.stringify(Bc(u));return y.useMemo(()=>_c(l,JSON.parse(d),c,o==="path"),[l,d,c,o])}function Wg(l,o){return Gh(l,o)}function Gh(l,o,u,c,d){je(Pn(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=y.useContext(Tt),{matches:g}=y.useContext(Ht),v=g[g.length-1],w=v?v.params:{},m=v?v.pathname:"/",b=v?v.pathnameBase:"/",E=v&&v.route;{let H=E&&E.path||"";Xh(m,!E||H.endsWith("*")||H.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${H}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${H}"> to <Route path="${H==="/"?"*":`${H}/*`}">.`)}let A=Ua(),O;if(o){let H=typeof o=="string"?Wn(o):o;je(b==="/"||H.pathname?.startsWith(b),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${b}" but pathname "${H.pathname}" was given in the \`location\` prop.`),O=H}else O=A;let U=O.pathname||"/",$=U;if(b!=="/"){let H=b.replace(/^\//,"").split("/");$="/"+U.replace(/^\//,"").split("/").slice(H.length).join("/")}let C=Nh(l,{pathname:$});jt(E||C!=null,`No routes matched location "${O.pathname}${O.search}${O.hash}" `),jt(C==null||C[C.length-1].route.element!==void 0||C[C.length-1].route.Component!==void 0||C[C.length-1].route.lazy!==void 0,`Matched leaf route at location "${O.pathname}${O.search}${O.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=tb(C&&C.map(H=>Object.assign({},H,{params:Object.assign({},w,H.params),pathname:na([b,h.encodeLocation?h.encodeLocation(H.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:H.pathname]),pathnameBase:H.pathnameBase==="/"?b:na([b,h.encodeLocation?h.encodeLocation(H.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:H.pathnameBase])})),g,u,c,d);return o&&_?y.createElement(oi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...O},navigationType:"POP"}},_):_}function Fg(){let l=rb(),o=Xg(l)?`${l.status} ${l.statusText}`:l instanceof Error?l.message:JSON.stringify(l),u=l instanceof Error?l.stack:null,c="rgba(200,200,200, 0.5)",d={padding:"0.5rem",backgroundColor:c},h={padding:"2px 4px",backgroundColor:c},g=null;return g=y.createElement(y.Fragment,null,y.createElement("p",null,"💿 Hey developer 👋"),y.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",y.createElement("code",{style:h},"ErrorBoundary")," or"," ",y.createElement("code",{style:h},"errorElement")," prop on your route.")),y.createElement(y.Fragment,null,y.createElement("h2",null,"Unexpected Application Error!"),y.createElement("h3",{style:{fontStyle:"italic"}},o),u?y.createElement("pre",{style:d},u):null,g)}var Pg=y.createElement(Fg,null),Ig=class extends y.Component{constructor(l){super(l),this.state={location:l.location,revalidation:l.revalidation,error:l.error}}static getDerivedStateFromError(l){return{error:l}}static getDerivedStateFromProps(l,o){return o.location!==l.location||o.revalidation!=="idle"&&l.revalidation==="idle"?{error:l.error,location:l.location,revalidation:l.revalidation}:{error:l.error!==void 0?l.error:o.error,location:o.location,revalidation:l.revalidation||o.revalidation}}componentDidCatch(l,o){this.props.unstable_onError&&this.props.unstable_onError(l,o)}render(){return this.state.error!==void 0?y.createElement(Ht.Provider,{value:this.props.routeContext},y.createElement(Lc.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function eb({routeContext:l,match:o,children:u}){let c=y.useContext(Fn);return c&&c.static&&c.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=o.route.id),y.createElement(Ht.Provider,{value:l},u)}function tb(l,o=[],u=null,c=null,d=null){if(l==null){if(!u)return null;if(u.errors)l=u.matches;else if(o.length===0&&!u.initialized&&u.matches.length>0)l=u.matches;else return null}let h=l,g=u?.errors;if(g!=null){let m=h.findIndex(b=>b.route.id&&g?.[b.route.id]!==void 0);je(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(g).join(",")}`),h=h.slice(0,Math.min(h.length,m+1))}let v=!1,w=-1;if(u)for(let m=0;m<h.length;m++){let b=h[m];if((b.route.HydrateFallback||b.route.hydrateFallbackElement)&&(w=m),b.route.id){let{loaderData:E,errors:A}=u,O=b.route.loader&&!E.hasOwnProperty(b.route.id)&&(!A||A[b.route.id]===void 0);if(b.route.lazy||O){v=!0,w>=0?h=h.slice(0,w+1):h=[h[0]];break}}}return h.reduceRight((m,b,E)=>{let A,O=!1,U=null,$=null;u&&(A=g&&b.route.id?g[b.route.id]:void 0,U=b.route.errorElement||Pg,v&&(w<0&&E===0?(Xh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),O=!0,$=null):w===E&&(O=!0,$=b.route.hydrateFallbackElement||null)));let C=o.concat(h.slice(0,E+1)),_=()=>{let H;return A?H=U:O?H=$:b.route.Component?H=y.createElement(b.route.Component,null):b.route.element?H=b.route.element:H=m,y.createElement(eb,{match:b,routeContext:{outlet:m,matches:C,isDataRoute:u!=null},children:H})};return u&&(b.route.ErrorBoundary||b.route.errorElement||E===0)?y.createElement(Ig,{location:u.location,revalidation:u.revalidation,component:U,error:A,children:_(),routeContext:{outlet:null,matches:C,isDataRoute:!0},unstable_onError:c}):_()},null)}function $c(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function ab(l){let o=y.useContext(Fn);return je(o,$c(l)),o}function nb(l){let o=y.useContext(Lr);return je(o,$c(l)),o}function lb(l){let o=y.useContext(Ht);return je(o,$c(l)),o}function Hc(l){let o=lb(l),u=o.matches[o.matches.length-1];return je(u.route.id,`${l} can only be used on routes that contain a unique "id"`),u.route.id}function ib(){return Hc("useRouteId")}function rb(){let l=y.useContext(Lc),o=nb("useRouteError"),u=Hc("useRouteError");return l!==void 0?l:o.errors?.[u]}function ob(){let{router:l}=ab("useNavigate"),o=Hc("useNavigate"),u=y.useRef(!1);return qh(()=>{u.current=!0}),y.useCallback(async(d,h={})=>{jt(u.current,Hh),u.current&&(typeof d=="number"?l.navigate(d):await l.navigate(d,{fromRouteId:o,...h}))},[l,o])}var rh={};function Xh(l,o,u){!o&&!rh[l]&&(rh[l]=!0,jt(!1,u))}y.memo(ub);function ub({routes:l,future:o,state:u,unstable_onError:c}){return Gh(l,void 0,u,c,o)}function cb({to:l,replace:o,state:u,relative:c}){je(Pn(),"<Navigate> may be used only in the context of a <Router> component.");let{static:d}=y.useContext(Tt);jt(!d,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:h}=y.useContext(Ht),{pathname:g}=Ua(),v=Yh(),w=_c(l,Bc(h),g,c==="path"),m=JSON.stringify(w);return y.useEffect(()=>{v(JSON.parse(m),{replace:o,state:u,relative:c})},[v,m,c,o,u]),null}function Ec(l){je(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function sb({basename:l="/",children:o=null,location:u,navigationType:c="POP",navigator:d,static:h=!1}){je(!Pn(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let g=l.replace(/^\/*/,"/"),v=y.useMemo(()=>({basename:g,navigator:d,static:h,future:{}}),[g,d,h]);typeof u=="string"&&(u=Wn(u));let{pathname:w="/",search:m="",hash:b="",state:E=null,key:A="default"}=u,O=y.useMemo(()=>{let U=ia(w,g);return U==null?null:{location:{pathname:U,search:m,hash:b,state:E,key:A},navigationType:c}},[g,w,m,b,E,A,c]);return jt(O!=null,`<Router basename="${g}"> is not able to match the URL "${w}${m}${b}" because it does not start with the basename, so the <Router> won't render anything.`),O==null?null:y.createElement(Tt.Provider,{value:v},y.createElement(oi.Provider,{children:o,value:O}))}function fb({children:l,location:o}){return Wg(jc(l),o)}function jc(l,o=[]){let u=[];return y.Children.forEach(l,(c,d)=>{if(!y.isValidElement(c))return;let h=[...o,d];if(c.type===y.Fragment){u.push.apply(u,jc(c.props.children,h));return}je(c.type===Ec,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),je(!c.props.index||!c.props.children,"An index route cannot have child routes.");let g={id:c.props.id||h.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(g.children=jc(c.props.children,h)),u.push(g)}),u}var Mr="get",Dr="application/x-www-form-urlencoded";function $r(l){return l!=null&&typeof l.tagName=="string"}function db(l){return $r(l)&&l.tagName.toLowerCase()==="button"}function pb(l){return $r(l)&&l.tagName.toLowerCase()==="form"}function hb(l){return $r(l)&&l.tagName.toLowerCase()==="input"}function xb(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function mb(l,o){return l.button===0&&(!o||o==="_self")&&!xb(l)}var Tr=null;function gb(){if(Tr===null)try{new FormData(document.createElement("form"),0),Tr=!1}catch{Tr=!0}return Tr}var bb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function fc(l){return l!=null&&!bb.has(l)?(jt(!1,`"${l}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Dr}"`),null):l}function yb(l,o){let u,c,d,h,g;if(pb(l)){let v=l.getAttribute("action");c=v?ia(v,o):null,u=l.getAttribute("method")||Mr,d=fc(l.getAttribute("enctype"))||Dr,h=new FormData(l)}else if(db(l)||hb(l)&&(l.type==="submit"||l.type==="image")){let v=l.form;if(v==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let w=l.getAttribute("formaction")||v.getAttribute("action");if(c=w?ia(w,o):null,u=l.getAttribute("formmethod")||v.getAttribute("method")||Mr,d=fc(l.getAttribute("formenctype"))||fc(v.getAttribute("enctype"))||Dr,h=new FormData(v,l),!gb()){let{name:m,type:b,value:E}=l;if(b==="image"){let A=m?`${m}.`:"";h.append(`${A}x`,"0"),h.append(`${A}y`,"0")}else m&&h.append(m,E)}}else{if($r(l))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');u=Mr,c=null,d=Dr,g=l}return h&&d==="text/plain"&&(g=h,h=void 0),{action:c,method:u.toLowerCase(),encType:d,formData:h,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function qc(l,o){if(l===!1||l===null||typeof l>"u")throw new Error(o)}function vb(l,o,u){let c=typeof l=="string"?new URL(l,typeof window>"u"?"server://singlefetch/":window.location.origin):l;return c.pathname==="/"?c.pathname=`_root.${u}`:o&&ia(c.pathname,o)==="/"?c.pathname=`${o.replace(/\/$/,"")}/_root.${u}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${u}`,c}async function wb(l,o){if(l.id in o)return o[l.id];try{let u=await import(l.module);return o[l.id]=u,u}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Sb(l){return l==null?!1:l.href==null?l.rel==="preload"&&typeof l.imageSrcSet=="string"&&typeof l.imageSizes=="string":typeof l.rel=="string"&&typeof l.href=="string"}async function zb(l,o,u){let c=await Promise.all(l.map(async d=>{let h=o.routes[d.route.id];if(h){let g=await wb(h,u);return g.links?g.links():[]}return[]}));return Ab(c.flat(1).filter(Sb).filter(d=>d.rel==="stylesheet"||d.rel==="preload").map(d=>d.rel==="stylesheet"?{...d,rel:"prefetch",as:"style"}:{...d,rel:"prefetch"}))}function oh(l,o,u,c,d,h){let g=(w,m)=>u[m]?w.route.id!==u[m].route.id:!0,v=(w,m)=>u[m].pathname!==w.pathname||u[m].route.path?.endsWith("*")&&u[m].params["*"]!==w.params["*"];return h==="assets"?o.filter((w,m)=>g(w,m)||v(w,m)):h==="data"?o.filter((w,m)=>{let b=c.routes[w.route.id];if(!b||!b.hasLoader)return!1;if(g(w,m)||v(w,m))return!0;if(w.route.shouldRevalidate){let E=w.route.shouldRevalidate({currentUrl:new URL(d.pathname+d.search+d.hash,window.origin),currentParams:u[0]?.params||{},nextUrl:new URL(l,window.origin),nextParams:w.params,defaultShouldRevalidate:!0});if(typeof E=="boolean")return E}return!0}):[]}function Eb(l,o,{includeHydrateFallback:u}={}){return jb(l.map(c=>{let d=o.routes[c.route.id];if(!d)return[];let h=[d.module];return d.clientActionModule&&(h=h.concat(d.clientActionModule)),d.clientLoaderModule&&(h=h.concat(d.clientLoaderModule)),u&&d.hydrateFallbackModule&&(h=h.concat(d.hydrateFallbackModule)),d.imports&&(h=h.concat(d.imports)),h}).flat(1))}function jb(l){return[...new Set(l)]}function Tb(l){let o={},u=Object.keys(l).sort();for(let c of u)o[c]=l[c];return o}function Ab(l,o){let u=new Set;return new Set(o),l.reduce((c,d)=>{let h=JSON.stringify(Tb(d));return u.has(h)||(u.add(h),c.push({key:h,link:d})),c},[])}function Qh(){let l=y.useContext(Fn);return qc(l,"You must render this element inside a <DataRouterContext.Provider> element"),l}function kb(){let l=y.useContext(Lr);return qc(l,"You must render this element inside a <DataRouterStateContext.Provider> element"),l}var Yc=y.createContext(void 0);Yc.displayName="FrameworkContext";function Zh(){let l=y.useContext(Yc);return qc(l,"You must render this element inside a <HydratedRouter> element"),l}function Mb(l,o){let u=y.useContext(Yc),[c,d]=y.useState(!1),[h,g]=y.useState(!1),{onFocus:v,onBlur:w,onMouseEnter:m,onMouseLeave:b,onTouchStart:E}=o,A=y.useRef(null);y.useEffect(()=>{if(l==="render"&&g(!0),l==="viewport"){let $=_=>{_.forEach(H=>{g(H.isIntersecting)})},C=new IntersectionObserver($,{threshold:.5});return A.current&&C.observe(A.current),()=>{C.disconnect()}}},[l]),y.useEffect(()=>{if(c){let $=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout($)}}},[c]);let O=()=>{d(!0)},U=()=>{d(!1),g(!1)};return u?l!=="intent"?[h,A,{}]:[h,A,{onFocus:ti(v,O),onBlur:ti(w,U),onMouseEnter:ti(m,O),onMouseLeave:ti(b,U),onTouchStart:ti(E,O)}]:[!1,A,{}]}function ti(l,o){return u=>{l&&l(u),u.defaultPrevented||o(u)}}function Db({page:l,...o}){let{router:u}=Qh(),c=y.useMemo(()=>Nh(u.routes,l,u.basename),[u.routes,l,u.basename]);return c?y.createElement(Ob,{page:l,matches:c,...o}):null}function Rb(l){let{manifest:o,routeModules:u}=Zh(),[c,d]=y.useState([]);return y.useEffect(()=>{let h=!1;return zb(l,o,u).then(g=>{h||d(g)}),()=>{h=!0}},[l,o,u]),c}function Ob({page:l,matches:o,...u}){let c=Ua(),{manifest:d,routeModules:h}=Zh(),{basename:g}=Qh(),{loaderData:v,matches:w}=kb(),m=y.useMemo(()=>oh(l,o,w,d,c,"data"),[l,o,w,d,c]),b=y.useMemo(()=>oh(l,o,w,d,c,"assets"),[l,o,w,d,c]),E=y.useMemo(()=>{if(l===c.pathname+c.search+c.hash)return[];let U=new Set,$=!1;if(o.forEach(_=>{let H=d.routes[_.route.id];!H||!H.hasLoader||(!m.some(Y=>Y.route.id===_.route.id)&&_.route.id in v&&h[_.route.id]?.shouldRevalidate||H.hasClientLoader?$=!0:U.add(_.route.id))}),U.size===0)return[];let C=vb(l,g,"data");return $&&U.size>0&&C.searchParams.set("_routes",o.filter(_=>U.has(_.route.id)).map(_=>_.route.id).join(",")),[C.pathname+C.search]},[g,v,c,d,m,o,l,h]),A=y.useMemo(()=>Eb(b,d),[b,d]),O=Rb(b);return y.createElement(y.Fragment,null,E.map(U=>y.createElement("link",{key:U,rel:"prefetch",as:"fetch",href:U,...u})),A.map(U=>y.createElement("link",{key:U,rel:"modulepreload",href:U,...u})),O.map(({key:U,link:$})=>y.createElement("link",{key:U,nonce:u.nonce,...$})))}function Cb(...l){return o=>{l.forEach(u=>{typeof u=="function"?u(o):u!=null&&(u.current=o)})}}var Vh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Vh&&(window.__reactRouterVersion="7.9.4")}catch{}function Ub({basename:l,children:o,window:u}){let c=y.useRef();c.current==null&&(c.current=wg({window:u,v5Compat:!0}));let d=c.current,[h,g]=y.useState({action:d.action,location:d.location}),v=y.useCallback(w=>{y.startTransition(()=>g(w))},[g]);return y.useLayoutEffect(()=>d.listen(v),[d,v]),y.createElement(sb,{basename:l,children:o,location:h.location,navigationType:h.action,navigator:d})}var Kh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Jh=y.forwardRef(function({onClick:o,discover:u="render",prefetch:c="none",relative:d,reloadDocument:h,replace:g,state:v,target:w,to:m,preventScrollReset:b,viewTransition:E,...A},O){let{basename:U}=y.useContext(Tt),$=typeof m=="string"&&Kh.test(m),C,_=!1;if(typeof m=="string"&&$&&(C=m,Vh))try{let F=new URL(window.location.href),re=m.startsWith("//")?new URL(F.protocol+m):new URL(m),Me=ia(re.pathname,U);re.origin===F.origin&&Me!=null?m=Me+re.search+re.hash:_=!0}catch{jt(!1,`<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let H=Kg(m,{relative:d}),[Y,V,P]=Mb(c,A),xe=Lb(m,{replace:g,state:v,target:w,preventScrollReset:b,relative:d,viewTransition:E});function ce(F){o&&o(F),F.defaultPrevented||xe(F)}let W=y.createElement("a",{...A,...P,href:C||H,onClick:_||h?o:ce,ref:Cb(O,V),target:w,"data-discover":!$&&u==="render"?"true":void 0});return Y&&!$?y.createElement(y.Fragment,null,W,y.createElement(Db,{page:H})):W});Jh.displayName="Link";var Nb=y.forwardRef(function({"aria-current":o="page",caseSensitive:u=!1,className:c="",end:d=!1,style:h,to:g,viewTransition:v,children:w,...m},b){let E=ui(g,{relative:m.relative}),A=Ua(),O=y.useContext(Lr),{navigator:U,basename:$}=y.useContext(Tt),C=O!=null&&Gb(E)&&v===!0,_=U.encodeLocation?U.encodeLocation(E).pathname:E.pathname,H=A.pathname,Y=O&&O.navigation&&O.navigation.location?O.navigation.location.pathname:null;u||(H=H.toLowerCase(),Y=Y?Y.toLowerCase():null,_=_.toLowerCase()),Y&&$&&(Y=ia(Y,$)||Y);const V=_!=="/"&&_.endsWith("/")?_.length-1:_.length;let P=H===_||!d&&H.startsWith(_)&&H.charAt(V)==="/",xe=Y!=null&&(Y===_||!d&&Y.startsWith(_)&&Y.charAt(_.length)==="/"),ce={isActive:P,isPending:xe,isTransitioning:C},W=P?o:void 0,F;typeof c=="function"?F=c(ce):F=[c,P?"active":null,xe?"pending":null,C?"transitioning":null].filter(Boolean).join(" ");let re=typeof h=="function"?h(ce):h;return y.createElement(Jh,{...m,"aria-current":W,className:F,ref:b,style:re,to:g,viewTransition:v},typeof w=="function"?w(ce):w)});Nb.displayName="NavLink";var Bb=y.forwardRef(({discover:l="render",fetcherKey:o,navigate:u,reloadDocument:c,replace:d,state:h,method:g=Mr,action:v,onSubmit:w,relative:m,preventScrollReset:b,viewTransition:E,...A},O)=>{let U=qb(),$=Yb(v,{relative:m}),C=g.toLowerCase()==="get"?"get":"post",_=typeof v=="string"&&Kh.test(v),H=Y=>{if(w&&w(Y),Y.defaultPrevented)return;Y.preventDefault();let V=Y.nativeEvent.submitter,P=V?.getAttribute("formmethod")||g;U(V||Y.currentTarget,{fetcherKey:o,method:P,navigate:u,replace:d,state:h,relative:m,preventScrollReset:b,viewTransition:E})};return y.createElement("form",{ref:O,method:C,action:$,onSubmit:c?w:H,...A,"data-discover":!_&&l==="render"?"true":void 0})});Bb.displayName="Form";function _b(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Wh(l){let o=y.useContext(Fn);return je(o,_b(l)),o}function Lb(l,{target:o,replace:u,state:c,preventScrollReset:d,relative:h,viewTransition:g}={}){let v=Yh(),w=Ua(),m=ui(l,{relative:h});return y.useCallback(b=>{if(mb(b,o)){b.preventDefault();let E=u!==void 0?u:ri(w)===ri(m);v(l,{replace:E,state:c,preventScrollReset:d,relative:h,viewTransition:g})}},[w,v,m,u,c,o,l,d,h,g])}var $b=0,Hb=()=>`__${String(++$b)}__`;function qb(){let{router:l}=Wh("useSubmit"),{basename:o}=y.useContext(Tt),u=ib();return y.useCallback(async(c,d={})=>{let{action:h,method:g,encType:v,formData:w,body:m}=yb(c,o);if(d.navigate===!1){let b=d.fetcherKey||Hb();await l.fetch(b,u,d.action||h,{preventScrollReset:d.preventScrollReset,formData:w,body:m,formMethod:d.method||g,formEncType:d.encType||v,flushSync:d.flushSync})}else await l.navigate(d.action||h,{preventScrollReset:d.preventScrollReset,formData:w,body:m,formMethod:d.method||g,formEncType:d.encType||v,replace:d.replace,state:d.state,fromRouteId:u,flushSync:d.flushSync,viewTransition:d.viewTransition})},[l,o,u])}function Yb(l,{relative:o}={}){let{basename:u}=y.useContext(Tt),c=y.useContext(Ht);je(c,"useFormAction must be used inside a RouteContext");let[d]=c.matches.slice(-1),h={...ui(l||".",{relative:o})},g=Ua();if(l==null){h.search=g.search;let v=new URLSearchParams(h.search),w=v.getAll("index");if(w.some(b=>b==="")){v.delete("index"),w.filter(E=>E).forEach(E=>v.append("index",E));let b=v.toString();h.search=b?`?${b}`:""}}return(!l||l===".")&&d.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),u!=="/"&&(h.pathname=h.pathname==="/"?u:na([u,h.pathname])),ri(h)}function Gb(l,{relative:o}={}){let u=y.useContext($h);je(u!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=Wh("useViewTransitionState"),d=ui(l,{relative:o});if(!u.isTransitioning)return!1;let h=ia(u.currentLocation.pathname,c)||u.currentLocation.pathname,g=ia(u.nextLocation.pathname,c)||u.nextLocation.pathname;return Cr(d.pathname,g)!=null||Cr(d.pathname,h)!=null}s.div`
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
`;s.svg`
  display: block;
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`;s.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;s.circle`
  stroke: ${l=>l.$isX?"#ff0000":"#ff6b6b"};
  fill: ${l=>l.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`;s.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  pointer-events: none;
  user-select: none;
`;s.circle`
  fill: none;
  stroke: ${Ch.RING_LINE};
  pointer-events: none;
`;s.div`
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
`;s.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`;s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;s.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;s.div`
  font-size: ${l=>{switch(l.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${l=>l.$color||"#1f2937"};
  line-height: 1.2;
`;const Xb=Uh.bowType,Qb=Sc.find(l=>l.label==="18m")||Sc[1],Zb=Uh.targetSize,dc={defaultBowType:Xb,defaultDistance:Qb,defaultTargetSize:Zb},Vb=_r.displayName.minLength,Vn=_r.displayName.maxLength,Kb=_r.displayName.pattern,Ar={displayName:_r.displayName.messages},Fh=y.createContext(void 0);function Gc(){const l=y.useContext(Fh);if(l===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return l}function uh(l){const o={};if(l.displayName!==void 0){const u=l.displayName.trim();u.length>0?u.length<Vb?o.displayName=Ar.displayName.tooShort:u.length>Vn?o.displayName=Ar.displayName.tooLong:Kb.test(u)||(o.displayName=Ar.displayName.invalid):l.displayName.length>Vn&&(o.displayName=Ar.displayName.tooLong)}return o}function Xc(){const{profile:l,isLoading:o,refreshProfile:u}=Gc(),[c,d]=y.useState({}),h=y.useCallback(w=>uh({displayName:w}).displayName||null,[]),g=y.useCallback(async w=>{const m=uh(w);if(d(m),Object.keys(m).length>0)return!1;try{const b={displayName:w.displayName.trim(),defaultBowType:w.defaultBowType,defaultDistance:w.defaultDistance,defaultTargetSize:w.defaultTargetSize};return await Bt.createOrUpdateProfile(b),await u(),d({}),setTimeout(async()=>{try{const E=await Bt.getProfile();if(E){const A={...E,createdAt:E.createdAt||Date.now(),updatedAt:E.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:A}}))}}catch{}},100),!0}catch{return!1}},[u]),v=y.useCallback(async()=>{try{d({})}catch{}},[]);return{profile:l,isLoading:o,validationErrors:c,hasProfile:l!==null,saveProfile:g,validateDisplayName:h,clearProfile:v}}function Qc(){const{profile:l}=Xc();return{defaultBowType:l?.defaultBowType||dc.defaultBowType,defaultDistance:l?.defaultDistance||dc.defaultDistance,defaultTargetSize:l?.defaultTargetSize||dc.defaultTargetSize,profileUpdatedAt:l?.updatedAt||0}}function Nt(l){return`/darts/${l.replace(/^\//,"")}`}const ch={compound:{type:"compound",displayName:"Compound",iconPath:Nt("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Nt("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Nt("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Nt("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Nt("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Nt("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function Ph(l,o){const{defaultBowType:u}=Qc(),[c,d]=y.useState(u);y.useEffect(()=>{d(u)},[u]),y.useEffect(()=>{const m=b=>{const E=b.detail.profile;d(E.defaultBowType)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=c,g=Object.values(ch),v=y.useCallback(m=>{d(m)},[o]),w=ch[h];return{selectedBowType:h,selectedBowTypeConfig:w,availableBowTypes:g,selectBowType:v}}const sh=s.div`
  width: ${l=>l.$size}px;
  height: ${l=>l.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,Jb=s.img`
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
`,Wb=s.div`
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
`,Zc=({iconPath:l,alt:o,size:u=24,className:c})=>{const[d,h]=y.useState("loading"),g=()=>{h("loaded")},v=()=>{h("error")},w=o.charAt(0).toUpperCase();return d==="error"?p.jsx(sh,{$size:u,className:c,children:p.jsx(Wb,{$size:u,title:o,children:w})}):p.jsx(sh,{$size:u,className:c,children:p.jsx(Jb,{src:l,alt:o,$size:u,className:d,onLoad:g,onError:v})})},Fb=s.div`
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
`,Pb=s.div`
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

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }
`,Ib=s.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,e1=s.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,t1=s.div`
  padding: 20px 24px 24px;
`,a1=s.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,n1=s.button`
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
`,l1=s.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,i1=s.button`
  position: absolute;
  top: 16px;
  right: 16px;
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

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,Ih=({isOpen:l,selectedBowType:o,availableBowTypes:u,onSelect:c,onClose:d})=>{const h=y.useRef(null),g=y.useRef({});y.useEffect(()=>{if(!l)return;const m=E=>{E.key==="Escape"&&d()},b=E=>{h.current&&!h.current.contains(E.target)&&d()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",b)}},[l,d]),y.useEffect(()=>{if(l){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-bow-type]")?.focus()}},[l,o]);const v=m=>{c(m),d()},w=m=>{const b=m.target;if(!b.closest('[role="radio"]'))return;const E=b.getAttribute("data-bow-type"),A=u.findIndex($=>$.type===E);if(A===-1)return;const O=window.innerWidth<=768?2:3;let U=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),v(E);return;case"ArrowRight":m.preventDefault(),U=(A+1)%u.length;break;case"ArrowLeft":m.preventDefault(),U=(A-1+u.length)%u.length;break;case"ArrowDown":m.preventDefault(),U=A+O,U>=u.length&&(U=U%O,U>=u.length&&(U=u.length-1));break;case"ArrowUp":m.preventDefault(),U=A-O,U<0&&(U=Math.floor((u.length-1)/O)*O+A%O,U>=u.length&&(U=u.length-1));break;default:return}if(U!==-1){const $=u[U].type;g.current[$]?.focus()}};return l?p.jsx(Fb,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:p.jsxs(Pb,{ref:h,children:[p.jsxs(Ib,{children:[p.jsx(e1,{id:"bow-type-modal-title",children:"Select Bow Type"}),p.jsx(i1,{onClick:d,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),p.jsx(t1,{children:p.jsx(a1,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:w,children:u.map(m=>p.jsxs(n1,{ref:b=>{g.current[m.type]=b},$isSelected:o===m.type,onClick:()=>v(m.type),"data-bow-type":m.type,role:"radio","aria-checked":o===m.type,"aria-label":`Select ${m.displayName} bow`,title:`Select ${m.displayName} bow`,children:[p.jsx(Zc,{iconPath:m.iconPath,alt:`${m.displayName} bow icon`,size:32}),p.jsx(l1,{children:m.displayName})]},m.type))})})]})}):null},r1=s.button`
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
`,o1=s.div`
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
`,u1=s.div`
  position: relative;
  display: flex;
  align-items: center;
`;y.memo(({className:l,"data-testid":o})=>{const{selectedBowType:u,selectedBowTypeConfig:c,availableBowTypes:d,selectBowType:h}=Ph(),[g,v]=y.useState(!1),w=()=>{v(!0)},m=()=>{v(!1)},b=E=>{h(E)};return p.jsxs(u1,{className:l,"data-testid":o,children:[p.jsxs(r1,{onClick:w,"aria-label":`Current bow type: ${c.displayName}. Click to change bow type.`,title:`Current: ${c.displayName} bow`,"data-testid":"bow-type-selector-button",children:[p.jsx(Zc,{iconPath:c.iconPath,alt:`${c.displayName} bow`,size:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c.displayName}),p.jsx(o1,{"aria-hidden":"true"})]}),p.jsx(Ih,{isOpen:g,selectedBowType:u,availableBowTypes:d,onSelect:b,onClose:m})]})});const fh={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:lc["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:lc["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:lc["122cm"].totalDiameter}};function e0(l,o){const{defaultTargetSize:u}=Qc(),[c,d]=y.useState(u);y.useEffect(()=>{d(u)},[u]),y.useEffect(()=>{const m=b=>{const E=b.detail.profile;d(E.defaultTargetSize)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=l?.targetSize??c,g=Object.values(fh),v=y.useCallback(m=>{d(m),o?.(m)},[o]),w=fh[h];return{selectedTargetSize:h,selectedTargetConfig:w,availableTargetSizes:g,selectTargetSize:v}}const c1=s.div`
  width: ${l=>l.$iconSize}px;
  height: ${l=>l.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,s1=s.div`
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
`,Vc=({size:l,iconSize:o=24,className:u})=>p.jsx(c1,{$iconSize:o,className:u,children:p.jsx(s1,{$iconSize:o,$targetSize:l})}),f1=s.div`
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
`,d1=s.div`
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

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }
`,p1=s.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,h1=s.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,x1=s.div`
  padding: 20px 24px 24px;
`,m1=s.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,g1=s.button`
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
`,b1=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,y1=s.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,v1=s.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,w1=s.button`
  position: absolute;
  top: 16px;
  right: 16px;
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

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,t0=({isOpen:l,selectedTargetSize:o,availableTargetSizes:u,onSelect:c,onClose:d})=>{const h=y.useRef(null),g=y.useRef({});y.useEffect(()=>{if(!l)return;const m=E=>{E.key==="Escape"&&d()},b=E=>{h.current&&!h.current.contains(E.target)&&d()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",b)}},[l,d]),y.useEffect(()=>{if(l){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-target-size]")?.focus()}},[l,o]);const v=m=>{c(m),d()},w=m=>{const b=m.target;if(!b.closest('[role="radio"]'))return;const E=b.getAttribute("data-target-size"),A=u.findIndex(U=>U.size===E);if(A===-1)return;let O=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),v(E);return;case"ArrowDown":m.preventDefault(),O=(A+1)%u.length;break;case"ArrowUp":m.preventDefault(),O=(A-1+u.length)%u.length;break;default:return}if(O!==-1){const U=u[O].size;g.current[U]?.focus()}};return l?p.jsx(f1,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:p.jsxs(d1,{ref:h,children:[p.jsxs(p1,{children:[p.jsx(h1,{id:"target-size-modal-title",children:"Select Target Size"}),p.jsx(w1,{onClick:d,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),p.jsx(x1,{children:p.jsx(m1,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:w,children:u.map(m=>p.jsxs(g1,{ref:b=>{g.current[m.size]=b},$isSelected:o===m.size,onClick:()=>v(m.size),"data-target-size":m.size,"data-testid":`target-size-option-${m.size}`,role:"radio","aria-checked":o===m.size,"aria-label":`Select ${m.displayName} target size. ${m.description}.`,title:`Select ${m.displayName} target size`,children:[p.jsx(Vc,{size:m.size,iconSize:40}),p.jsxs(b1,{children:[p.jsx(y1,{children:m.displayName}),p.jsx(v1,{children:m.description})]})]},m.size))})})]})}):null},S1=s.button`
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
`,z1=s.div`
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
`,E1=s.div`
  position: relative;
  display: flex;
  align-items: center;
`;y.memo(({currentEnd:l,onSelect:o,className:u,"data-testid":c})=>{const{selectedTargetSize:d,selectedTargetConfig:h,availableTargetSizes:g,selectTargetSize:v}=e0(l,o),[w,m]=y.useState(!1),b=()=>{m(!0)},E=()=>{m(!1)},A=O=>{v(O)};return p.jsxs(E1,{className:u,"data-testid":c,children:[p.jsxs(S1,{onClick:b,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${h.displayName}. Click to change target size.`,title:`Current: ${h.displayName} target`,"data-testid":"target-size-selector-button",children:[p.jsx(Vc,{size:d,iconSize:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:h.displayName}),p.jsx(z1,{"aria-hidden":"true"})]}),p.jsx(t0,{isOpen:w,selectedTargetSize:d,availableTargetSizes:g,onSelect:A,onClose:E})]})});function a0(){const{profilePictureUrl:l,profilePictureMetadata:o,isLoading:u,refreshProfilePicture:c}=Gc(),[d,h]=y.useState(null),[g,v]=y.useState(null),w=y.useCallback(async O=>{try{if(O.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(O.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await Bt.uploadProfilePicture(O),await c(),g&&URL.revokeObjectURL(g),h(null),v(null),!0}catch($){const C=$;if(C.message?.includes("profile")||C.status===404){const _=URL.createObjectURL(O);return h(O),v(_),!0}else throw $}}catch{return!1}},[g,c]),m=y.useCallback(async()=>{try{return await Bt.deleteProfilePicture(),await c(),!0}catch{return!1}},[c]),b=y.useCallback(async()=>{if(!d)return!1;try{return await Bt.uploadProfilePicture(d),g&&URL.revokeObjectURL(g),h(null),v(null),await c(),!0}catch{return!1}},[d,g,c]),E=y.useCallback(()=>{g&&URL.revokeObjectURL(g),h(null),v(null)},[g]),A=g||l;return{profilePictureUrl:A,metadata:o,isLoading:u,hasProfilePicture:A!==null,hasTemporaryImage:d!==null,uploadProfilePicture:w,deleteProfilePicture:m,saveTemporaryImage:b,clearTemporaryImage:E}}const Jn=new Map;async function Tc(l,o){try{const u=Jn.get(l);if(u)return u;const c=await fetch(l,{headers:{"X-Session-Token":o}});if(!c.ok)return null;const d=await c.blob(),h=URL.createObjectURL(d);return Jn.set(l,h),h}catch{return null}}function n0(l){return Jn.get(l)}function Ac(l,o){Jn.set(l,o)}function j1(){Jn.forEach(l=>URL.revokeObjectURL(l)),Jn.clear()}const _2=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:Ac,clearBlobUrlCache:j1,getCachedBlobUrl:n0,preloadImageToCache:Tc},Symbol.toStringTag,{value:"Module"})),T1=s.img`
  /* Inherit all styling from parent */
`,Kc=s.div`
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
`,A1=s(Kc)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,k1=s(Kc)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,Jc=({src:l,alt:o,className:u,onError:c,sessionToken:d})=>{const[h,g]=y.useState(null),[v,w]=y.useState(!1),[m,b]=y.useState(!0),E=y.useRef(null),A=y.useRef("");return y.useEffect(()=>{if(!l){b(!1);return}const O=n0(l);if(O){g(O),w(!1),b(!1),A.current=l;return}return b(!0),w(!1),A.current=l,E.current&&E.current.abort(),E.current=new AbortController,(async()=>{try{const $=d||await Ca();if(!$)throw new Error("No session token available");const C=await fetch(l,{headers:{"X-Session-Token":$},signal:E.current?.signal});if(!C.ok)throw new Error(`HTTP ${C.status}`);const _=await C.blob(),H=URL.createObjectURL(_);Ac(l,H),g(H),w(!1),b(!1)}catch($){if($ instanceof Error&&$.name==="AbortError")return;try{const C=await fetch(l,{signal:E.current?.signal});if(!C.ok)throw new Error(`HTTP ${C.status}`);const _=await C.blob(),H=URL.createObjectURL(_);Ac(l,H),g(H),w(!1),b(!1)}catch(C){if(C instanceof Error&&C.name==="AbortError")return;Ca().then(_=>{}),w(!0),b(!1),c?.()}}})(),()=>{E.current&&E.current.abort()}},[l,d,c]),m?p.jsx(A1,{className:u,children:"Loading image..."}):v?p.jsx(k1,{className:u,children:"Failed to load image"}):h?p.jsx(T1,{src:h,alt:o,className:u}):p.jsx(Kc,{className:u,children:"No image available"})},M1=s.button`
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
`,D1=s.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,R1=s.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,O1=s(Jc)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,C1=s.svg`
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
`;y.memo(la.forwardRef(({onClick:l,className:o,"data-testid":u},c)=>{const{profile:d}=Xc(),{profilePictureUrl:h,hasProfilePicture:g}=a0(),[v,w]=y.useState(null),[m,b]=y.useState(!1);y.useEffect(()=>{const $=C=>{w(C.detail.profile)};return window.addEventListener("profileUpdated",$),()=>window.removeEventListener("profileUpdated",$)},[]),y.useEffect(()=>{b(!1)},[h]);const E=v||d,A=E!==null,O=$=>{const C=$.split(" ").filter(Boolean);return C.length===0?"":C.length===1?C[0][0].toUpperCase():(C[0][0]+C[C.length-1][0]).toUpperCase()},U=()=>g&&h&&!m?p.jsx(O1,{src:h,alt:"Profile Picture",onError:()=>{b(!0)}}):A&&E?.displayName?p.jsx(R1,{children:O(E.displayName)}):p.jsx(D1,{src:Nt("/images/silhouette.png"),alt:"Profile Silhouette"});return p.jsxs(M1,{ref:c,$hasProfile:A||g,onClick:l,className:o,"data-testid":u,"aria-label":A?"Edit profile":"Create profile",title:A?"Edit profile":"Create profile",children:[U(),p.jsx(C1,{$hasProfile:A||g,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:p.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function l0(l,o,u){const{defaultDistance:c}=Qc(),[d,h]=y.useState(c);y.useEffect(()=>{h(c)},[c]),y.useEffect(()=>{const m=b=>{const E=b.detail.profile;h(E.defaultDistance)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const g=l?.arrows&&l.arrows.length>0&&l.distance?l.distance:u??d,v=Sc,w=y.useCallback(m=>{h(m),o?.(m)},[o]);return{selectedDistance:g,availableDistances:v,selectDistance:w}}const U1=s.div`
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
`,N1=s.div`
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

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }
`,B1=s.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,_1=s.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,L1=s.div`
  padding: 20px 24px 24px;
`,$1=s.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,H1=s.button`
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
`,q1=s.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Y1=s.button`
  position: absolute;
  top: 16px;
  right: 16px;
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

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,i0=({isOpen:l,selectedDistance:o,availableDistances:u,onSelect:c,onClose:d})=>{const h=y.useRef(null),g=y.useRef({});y.useEffect(()=>{if(!l)return;const m=E=>{E.key==="Escape"&&d()},b=E=>{h.current&&!h.current.contains(E.target)&&d()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",b)}},[l,d]),y.useEffect(()=>{if(l){const m=g.current[o.label];m&&m.focus()}},[l,o]);const v=m=>{c(m),d()},w=m=>{const b=m.target;if(!b.closest('[role="radio"]'))return;const E=b.getAttribute("data-distance"),A=u.findIndex($=>$.label===E);if(A===-1)return;let O=-1;const U=window.innerWidth<=768?2:3;switch(m.key){case"Enter":case" ":m.preventDefault(),v(u[A]);return;case"ArrowRight":m.preventDefault(),O=(A+1)%u.length;break;case"ArrowLeft":m.preventDefault(),O=(A-1+u.length)%u.length;break;case"ArrowDown":m.preventDefault(),O=A+U,O>=u.length&&(O=O%U,O>=u.length&&(O=u.length-1));break;case"ArrowUp":m.preventDefault(),O=A-U,O<0&&(O=Math.floor((u.length-1)/U)*U+A%U,O>=u.length&&(O=u.length-1));break;default:return}if(O!==-1){const $=u[O];g.current[$.label]?.focus()}};return l?p.jsx(U1,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:p.jsxs(N1,{ref:h,children:[p.jsxs(B1,{children:[p.jsx(_1,{id:"distance-modal-title",children:"Select Distance"}),p.jsx(Y1,{onClick:d,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),p.jsx(L1,{children:p.jsx($1,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:w,children:u.map(m=>p.jsx(H1,{ref:b=>{g.current[m.label]=b},$isSelected:o.label===m.label,onClick:()=>v(m),"data-distance":m.label,role:"radio","aria-checked":o.label===m.label,"aria-label":`Select ${m.label}`,title:`Select ${m.label}`,children:p.jsx(q1,{children:m.label})},m.label))})})]})}):null},G1=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,X1=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,Q1=s.div`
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
`,Z1=s(Jc)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,V1=s.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,K1=s.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,pc=s.button`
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
`,J1=s.input`
  display: none;
`,hc=s.div`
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
`,W1=s.div`
  font-size: 12px;
  color: #ef4444;
`,F1=s.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,P1=({className:l})=>{const{profilePictureUrl:o,hasProfilePicture:u,isLoading:c,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:g,hasTemporaryImage:v}=a0(),w=y.useRef(null),[m,b]=y.useState(null),[E,A]=y.useState(!1),O=y.useCallback(()=>{b("Failed to load profile picture")},[]);la.useEffect(()=>{const _=async()=>{if(v)try{await g()}catch{}};if(v)return window.addEventListener("profileUpdated",_),()=>window.removeEventListener("profileUpdated",_)},[v,g]);const U=()=>{b(null),w.current?.click()},$=async _=>{const H=_.target.files?.[0];if(H){A(!0),b(null);try{await d(H)||b("Failed to upload profile picture")}catch(Y){b(Y instanceof Error?Y.message:"Upload failed")}finally{A(!1),w.current&&(w.current.value="")}}},C=async()=>{A(!0),b(null);try{await h()||b("Failed to delete profile picture")}catch(_){b(_ instanceof Error?_.message:"Delete failed")}finally{A(!1)}};return p.jsxs(G1,{className:l,"data-testid":"profile-picture-upload",children:[p.jsx(Q1,{"data-testid":"profile-picture-container",children:u&&o?p.jsx(Z1,{src:o,alt:"Profile Picture",onError:O,"data-testid":"profile-picture-preview"}):p.jsx(V1,{"data-testid":"profile-picture-placeholder",children:"👤"})}),p.jsxs(X1,{children:[p.jsx(K1,{children:u?p.jsxs(p.Fragment,{children:[p.jsx(pc,{type:"button",$variant:"secondary",onClick:U,disabled:c||E,"data-testid":"change-photo-button",children:E?p.jsx(hc,{}):"Change"}),p.jsx(pc,{type:"button",$variant:"danger",onClick:C,disabled:c||E,"data-testid":"remove-photo-button",children:E?p.jsx(hc,{}):"Remove"})]}):p.jsx(pc,{type:"button",$variant:"primary",onClick:U,disabled:c||E,"data-testid":"add-photo-button",children:E?p.jsx(hc,{}):"Add Photo"})}),p.jsx(F1,{children:"Supports JPEG, PNG, WebP up to 5MB"}),m&&p.jsx(W1,{"data-testid":"upload-error",children:m})]}),p.jsx(J1,{ref:w,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:$})]})};function I1(){navigator.storage?.persist&&navigator.storage.persisted().then(l=>l?!0:navigator.storage.persist()).then(l=>{}).catch(l=>{})}const r0="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",o0=Uc.backupFormat,u0=1;class Rr extends Error{}const In=l=>typeof l=="object"&&l!==null&&!Array.isArray(l),Hr=l=>typeof l=="string",$t=l=>typeof l=="string"&&l.length>0,ze=l=>typeof l=="number"&&Number.isFinite(l),Kn=l=>Number.isInteger(l)&&l>=0,an=l=>typeof l=="boolean",ey=l=>l===null||ze(l),dh=l=>l===void 0||ze(l),ty=l=>l==null||Hr(l),c0=l=>o=>typeof o=="string"&&l.includes(o),s0=c0(eg),f0=c0(tg),d0=l=>typeof l=="string"&&/\d/.test(l),ay=l=>Number.isInteger(l)&&l>=0&&l<=10,kc=l=>l===void 0||an(l),ph=l=>l===void 0||Kn(l),ny=new Set([...Array.from({length:21},(l,o)=>o),25]),hh=l=>In(l)&&ny.has(l.segment)&&[0,1,2,3].includes(l.multiplier)&&l.segment===0==(l.multiplier===0)&&!(l.segment===25&&l.multiplier===3),ly=l=>l===void 0||hh(l)&&(l.aim===void 0||l.aim===null||hh(l.aim)&&l.aim.multiplier>0)&&kc(l.edited),iy=l=>l===void 0||In(l)&&ze(l.scored)&&ph(l.remainingBefore)&&ph(l.remainingAfter)&&kc(l.bust)&&kc(l.checkout),ry=l=>l===void 0||In(l)&&(l.mode==="practice"||l.mode==="x01"&&(l.start===301||l.start===501)&&an(l.doubleIn)&&an(l.doubleOut)),p0=l=>typeof l=="string"&&/^data:[^,]*;base64,/.test(l),oy={id:$t,display_name:Hr,default_bow_type:s0,default_distance:d0,default_target_size:f0,created_at:ze,updated_at:ze},uy={id:$t,start_time:ze,end_time:ey,total_score:ze,arrow_count:Kn,x_count:Kn,ten_count:Kn,average:ze,is_complete:an,round_id:ty,created_at:ze,seq:ze},cy={id:$t,session_id:$t,end_number:Kn,end_total:ze,num_arrows:Kn,target_size:f0,distance:d0,bow_type:s0,created_at:ze,seq:ze},sy={id:$t,end_id:$t,x_coord:ze,y_coord:ze,score:ay,is_x_ring:an,is_miss:an,hit_timestamp:ze,created_at:ze,seq:ze},fy={...uy,game:ry},dy={...cy,visit:iy},py={...sy,score:l=>Number.isInteger(l)&&l>=0&&l<=60,dart:ly},hy={id:$t,dataUrl:p0,mimeType:Hr,fileSize:ze,width:ze,height:ze,createdAt:ze,updatedAt:ze},xy={id:$t,endId:$t,sessionId:$t,dataUrl:p0,mimeType:Hr,fileSize:ze,width:dh,height:dh,createdAt:ze,isSynced:l=>l===void 0||an(l)};function _t(l){throw new Rr(`This backup is damaged (${l}).`)}function Wc(l,o,u){In(l)||_t(`${u} is not a record`);for(const[c,d]of Object.entries(o))d(l[c])||_t(`${u}.${c} is missing or invalid`);return l}function Or(l,o,u){Array.isArray(l)||_t(`${u} is missing`);const c=new Set;return l.map((d,h)=>{const g=Wc(d,o,`${u}[${h}]`);return c.has(g.id)&&_t(`${u}[${h}].id is a duplicate`),c.add(g.id),g})}function my(l){In(l)||_t("data is missing");const o=l.user===null||l.user===void 0?null:Wc(l.user,oy,"user"),u=Or(l.sessions,fy,"sessions"),c=Or(l.ends,dy,"ends"),d=Or(l.arrows,py,"arrows");d.forEach((v,w)=>{v.dart&&v.dart.segment*v.dart.multiplier!==v.score&&_t(`arrows[${w}].score does not match its dart`)}),(!Number.isInteger(l.seq)||l.seq<1)&&_t("seq is missing or invalid");const h=new Set(u.map(v=>v.id));c.forEach((v,w)=>{h.has(v.session_id)||_t(`ends[${w}] refers to a missing session`)});const g=new Set(c.map(v=>v.id));return d.forEach((v,w)=>{g.has(v.end_id)||_t(`arrows[${w}] refers to a missing end`)}),{user:o,sessions:u,ends:c,arrows:d,seq:l.seq}}function gy(l){const o=o0;let u;try{u=JSON.parse(l)}catch{throw new Rr("This file is not valid JSON.")}if(!In(u)||u.format!==o)throw new Rr("This file is not a Darts backup.");const{version:c}=u;if((typeof c!="number"||!Number.isInteger(c)||c<1)&&_t("version is missing or invalid"),c>u0)throw new Rr("This backup was made by a newer version of the app. Update the app and try again.");const d=my(u.data),h=u.profilePicture===null||u.profilePicture===void 0?null:Wc(u.profilePicture,hy,"profilePicture"),g=u.endPictures===void 0?[]:Or(u.endPictures,xy,"endPictures");return{format:o,version:c,exportedAt:String(u.exportedAt??""),data:d,profilePicture:h,endPictures:g}}function by(l){return new Promise((o,u)=>{const c=new FileReader;c.onload=()=>o(String(c.result)),c.onerror=()=>u(c.error),c.readAsDataURL(l)})}async function yy(l){return(await fetch(l)).blob()}async function xh(l){const{blob:o,...u}=l;return{...u,dataUrl:await by(o)}}async function mh(l){const{dataUrl:o,...u}=l;return{...u,blob:await yy(o)}}async function vy(){const[l,o,u]=await Promise.all([st().exportData(),ng(),lg()]);return{format:o0,version:u0,exportedAt:new Date().toISOString(),data:l,profilePicture:o?await xh(o):null,endPictures:await Promise.all(u.map(xh))}}async function wy(){const l=await vy(),o=new Blob([JSON.stringify(l)],{type:"application/json"}),u=URL.createObjectURL(o),c=document.createElement("a");c.href=u,c.download=`${Uc.backupFilePrefix}-${l.exportedAt.slice(0,10)}.json`,document.body.appendChild(c),c.click(),document.body.removeChild(c),setTimeout(()=>URL.revokeObjectURL(u),1e4)}async function Sy(l){let o,u;try{o=l.profilePicture?await mh(l.profilePicture):null,u=(await Promise.all(l.endPictures.map(mh))).map(c=>({...c,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await st().replaceData(l.data,[{kind:"attachment",key:"profilePicture",value:o}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await ag(u)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const zy=s.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,Ey=s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,jy=s.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,Ty=s.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,gh=s.button`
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
`,Ay=s.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${l=>l.$error?"#dc2626":"#047857"};
`;function h0(){const l=y.useRef(null),[o,u]=y.useState(!1),[c,d]=y.useState(null),h=async()=>{u(!0),d(null);try{await wy(),d({message:"Backup file downloaded.",error:!1})}catch{d({message:"Export failed.",error:!0})}finally{u(!1)}},g=async v=>{d(null);let w;try{w=gy(await v.text())}catch(b){d({message:b instanceof Error?b.message:"Invalid file.",error:!0});return}const m=w.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${m} session${m===1?"":"s"})? Data not in the backup will be lost.`)){u(!0);try{await Sy(w),window.location.reload()}catch(b){d({message:b instanceof Error?b.message:"Import failed.",error:!0}),u(!1)}}};return p.jsxs(zy,{"data-testid":"local-data-section",children:[p.jsx(Ey,{children:"Your data"}),p.jsx(jy,{children:r0}),p.jsxs(Ty,{children:[p.jsx(gh,{type:"button",onClick:h,disabled:o,"data-testid":"export-data-button",children:"Export data"}),p.jsx(gh,{type:"button",onClick:()=>l.current?.click(),disabled:o,"data-testid":"import-data-button",children:"Import data"}),p.jsx("input",{ref:l,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:v=>{const w=v.target.files?.[0];v.target.value="",w&&g(w)}})]}),c&&p.jsx(Ay,{$error:c.error,role:"status",children:c.message})]})}const ky=s.div`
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
`,My=s.div`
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
`,Dy=s.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,Ry=s.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,Oy=s.button`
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
`,Cy=s.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,Uy=s.div`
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
`,xc=s.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`,Ny=s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`,By=s.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,_y=s.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,Ly=s.input`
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
`,$y=s.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,Hy=s.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,qy=s.div`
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
`,bh=s.button`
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
`,Yy=s.div`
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
`,Gy=s.div`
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
`,mc=s.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,gc=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,Fc=s.button`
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
`,Pc=s.div`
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
`,Xy=({selectedBowType:l,availableBowTypes:o,onSelect:u,"data-testid":c})=>{const[d,h]=y.useState(!1),g=o.find(v=>v.type===l);return p.jsxs("div",{"data-testid":c,children:[p.jsxs(Fc,{type:"button",onClick:()=>h(!0),"aria-label":`Current bow type: ${g?.displayName}. Click to change bow type.`,title:`Current: ${g?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[p.jsx(Zc,{iconPath:g?.iconPath||Nt("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${g?.displayName} bow`,size:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g?.displayName}),p.jsx(Pc,{"aria-hidden":"true"})]}),p.jsx(Ih,{isOpen:d,selectedBowType:l,availableBowTypes:o,onSelect:u,onClose:()=>h(!1)})]})},Qy=({selectedDistance:l,availableDistances:o,onSelect:u,"data-testid":c})=>{const[d,h]=y.useState(!1),g=l?.label||"Select Distance";return p.jsxs("div",{"data-testid":c,children:[p.jsxs(Fc,{type:"button",onClick:()=>h(!0),"aria-label":`Current distance: ${g}. Click to change distance.`,title:`Current: ${g}`,"data-testid":"distance-selector-button",children:[g,p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g}),p.jsx(Pc,{"aria-hidden":"true"})]}),p.jsx(i0,{isOpen:d,selectedDistance:l,availableDistances:o,onSelect:u,onClose:()=>h(!1)})]})},Zy=({selectedTargetSize:l,availableTargetSizes:o,onSelect:u,"data-testid":c})=>{const[d,h]=y.useState(!1),g=o.find(v=>v.size===l);return p.jsxs("div",{"data-testid":c,children:[p.jsxs(Fc,{type:"button",onClick:()=>h(!0),"aria-label":`Current target size: ${g?.displayName}. Click to change target size.`,title:`Current: ${g?.displayName} target`,"data-testid":"target-size-selector-button",children:[p.jsx(Vc,{size:l,iconSize:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g?.displayName}),p.jsx(Pc,{"aria-hidden":"true"})]}),p.jsx(t0,{isOpen:d,selectedTargetSize:l,availableTargetSizes:o,onSelect:u,onClose:()=>h(!1)})]})};y.memo(({isOpen:l,onClose:o,triggerElementRef:u})=>{const c=y.useRef(null),d=y.useRef(null),h=y.useRef(null),g=y.useRef(null),{profile:v,saveProfile:w,validationErrors:m,validateDisplayName:b}=Xc(),{availableBowTypes:E,selectedBowType:A}=Ph(),{availableDistances:O,selectedDistance:U}=l0(),{availableTargetSizes:$,selectedTargetSize:C}=e0(),[_,H]=y.useState({displayName:"",defaultBowType:A,defaultDistance:U,defaultTargetSize:C}),[Y,V]=y.useState(!1),[P,xe]=y.useState(!1),[ce,W]=y.useState(null);y.useEffect(()=>{l&&requestAnimationFrame(()=>{H({displayName:v?.displayName||"",defaultBowType:A,defaultDistance:U||O[0]||{value:18,label:"18m"},defaultTargetSize:C}),xe(!1),W(null)})},[l,v,A,U,C,O]),y.useEffect(()=>{if(_.displayName.length>Vn)W(`Display name must be no more than ${Vn} characters`);else{const R=b(_.displayName);W(R)}},[_.displayName,b]),y.useEffect(()=>{!l&&u?.current&&u.current.focus()},[l,u]),y.useEffect(()=>{if(!l)return;const R={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=R.overflow,document.body.style.position=R.position,document.body.style.width=R.width}},[l]),y.useEffect(()=>{if(!l)return;const R=c.current?.querySelector("[data-modal-body]");if(!R)return;let q;const G=()=>{if(document.activeElement instanceof HTMLElement){const I=document.activeElement.tagName.toLowerCase();(I==="input"||I==="textarea")&&(clearTimeout(q),q=setTimeout(()=>{document.activeElement.blur()},100))}};return R.addEventListener("scroll",G,{passive:!0}),()=>{R.removeEventListener("scroll",G),clearTimeout(q)}},[l]),y.useEffect(()=>{if(!l)return;const R=G=>{if(G.key==="Escape"){o();return}if(G.key==="Tab"){const I=c.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(I&&I.length>0){const se=I[0],Oe=I[I.length-1];G.shiftKey&&document.activeElement===se?(G.preventDefault(),Oe.focus()):!G.shiftKey&&document.activeElement===Oe&&(G.preventDefault(),se.focus())}}},q=G=>{c.current&&!c.current.contains(G.target)&&o()};return document.addEventListener("keydown",R),document.addEventListener("mousedown",q),()=>{document.removeEventListener("keydown",R),document.removeEventListener("mousedown",q)}},[l,o]),y.useEffect(()=>{l&&g.current&&requestAnimationFrame(()=>{g.current?.focus()})},[l]);const F=y.useCallback((R,q)=>{H(G=>{const I={...G,[R]:q};return xe(!0),I})},[]),re=async R=>{R.preventDefault(),V(!0);try{await w(_)&&(xe(!1),o(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{V(!1)}},Me=()=>{o()},ve=ce||m.displayName,At=_.displayName.length>Vn,et=P&&!Y&&!At;return l?p.jsx(ky,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:p.jsxs(My,{ref:c,"data-testid":"profile-modal",children:[p.jsxs(Dy,{children:[p.jsx(Ry,{id:"profile-modal-title",children:"Edit Profile"}),p.jsx(Oy,{ref:g,onClick:o,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),p.jsxs(Cy,{onSubmit:re,children:[p.jsxs(Uy,{"data-modal-body":!0,children:[p.jsx(xc,{children:p.jsx(P1,{})}),p.jsx(xc,{children:p.jsxs(By,{children:[p.jsx(_y,{htmlFor:"displayName",children:"Name"}),p.jsx(Ly,{ref:d,id:"displayName",type:"text",value:_.displayName,onChange:R=>F("displayName",R.target.value),placeholder:"Enter your name",maxLength:Vn+10,$hasError:!!ve,"aria-describedby":ve?"displayName-error":void 0}),ve&&p.jsxs($y,{id:"displayName-error",role:"alert",children:[p.jsx(Hy,{children:"⚠"}),ve]})]})}),p.jsxs(xc,{children:[p.jsx(Ny,{children:"Archery Preferences"}),p.jsxs(Gy,{children:[p.jsxs(gc,{children:[p.jsx(Xy,{selectedBowType:_.defaultBowType,availableBowTypes:E,onSelect:R=>F("defaultBowType",R),"data-testid":"profile-bow-type-selector"}),p.jsx(mc,{children:"Bow Type"})]}),p.jsxs(gc,{children:[p.jsx(Qy,{selectedDistance:_.defaultDistance,availableDistances:O,onSelect:R=>F("defaultDistance",R),"data-testid":"profile-distance-selector"}),p.jsx(mc,{children:"Distance"})]}),p.jsxs(gc,{children:[p.jsx(Zy,{selectedTargetSize:_.defaultTargetSize,availableTargetSizes:$,onSelect:R=>F("defaultTargetSize",R),"data-testid":"profile-target-size-selector"}),p.jsx(mc,{children:"Target Size"})]})]})]}),p.jsx(h0,{})]}),p.jsxs(qy,{"data-testid":"profile-modal-footer",children:[p.jsx(bh,{ref:h,type:"submit",$variant:"primary",disabled:!et,"aria-label":"Save",title:"Save",children:Y?p.jsx(Yy,{}):p.jsx("span",{style:{color:"#10b981"},children:"✓"})}),p.jsxs(bh,{type:"button",$variant:"secondary",onClick:Me,disabled:Y,"aria-label":"Cancel",title:"Cancel",children:[p.jsx("span",{style:{color:"#ef4444"},children:"✕"}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});s.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;s.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;s.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`;s.select`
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
`;s.input`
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
`;s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;s.button`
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
`;s.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;s.div`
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
`;s.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`;s.div`
  font-size: 36px;
  font-weight: 700;
  color: ${l=>l.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;s.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;s.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;s.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`;s.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`;s.span`
  font-weight: 600;
  color: #1f2937;
`;s.div`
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
`;s.svg`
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
`;s.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;s.circle`
  stroke: ${l=>l.$isMiss?"#9ca3af":l.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${l=>l.$isMiss?"#6b7280":l.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${l=>l.$isMiss?.7:.9};
`;s.text`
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
`;s.circle`
  fill: none;
  stroke: ${Ch.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`;s.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;s.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`;s.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`;s.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`;s.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`;s.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${l=>{switch(l.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${l=>{switch(l.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`;s.div`
  margin-top: 4px;
`;s.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;s.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`;s.div`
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
`;s.div`
  position: relative;
`;s.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`;s.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`;s.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`;s.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`;s.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;s.div`
  margin-bottom: 20px;
`;s.select`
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
`;s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;s.div`
  display: flex;
  flex-direction: column;
`;s.div`
  display: flex;
  flex-direction: column;
`;s.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;s.div`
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
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;s.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;s.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`;s.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`;s.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`;s.div`
  width: ${l=>l.$width}%;
  height: 100%;
  background: ${l=>l.$color};
`;s.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`;s.table`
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
`;s.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;s.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;s.table`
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
`;s.tr`
  cursor: pointer;

  &:hover,
  &:focus {
    background: #eff6ff;
    outline: none;
  }
`;s.span`
  color: #9ca3af;
  font-size: 12px;
`;s.div`
  text-align: center;
  padding: 32px 16px;
  color: #6b7280;
  font-size: 14px;
`;s.div`
  font-size: 12px;
  color: #1d4ed8;
`;s.span`
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 700;
  color: #92400e;
  background: #fef3c7;
  border-radius: 999px;
`;s.button`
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
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.table`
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
`;s.p`
  font-size: 14px;
  color: #1f2937;
  margin: 12px 0 0 0;
`;s.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;s.button`
  background: transparent;
  border: none;
  color: #3b82f6;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 0;
  margin-bottom: 12px;
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.div`
  font-size: 14px;
  color: #1d4ed8;
  margin: -4px 0 12px 0;
`;s.div`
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
`;s.table`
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
`;s.div`
  text-align: center;
  padding: 40px 16px;
  color: #6b7280;
`;s.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 16px 0 8px 0;
`;s.table`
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
`;s.button`
  background: none;
  border: none;
  padding: 0;
  color: #3b82f6;
  cursor: pointer;
  font-size: 14px;
`;s.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;s.div`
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
`;s.div`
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
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;s.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;s.button`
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
`;s.div`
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
`;s.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`;s.div`
  padding: 40px 20px;
  text-align: center;
`;s.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`;s.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;s.button`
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
`;s.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e5e7eb;
`;s.button`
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
`;s.button`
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
`;class Vy{constructor(){wt(this,"listeners",new Set);wt(this,"_isOnline",Nc);wt(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});wt(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(o){return this.listeners.add(o),()=>{this.listeners.delete(o)}}notifyListeners(o){this.listeners.forEach(u=>{try{u(o)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const en=new Vy;function Ky(){const[l,o]=la.useState(en.isOnline);return la.useEffect(()=>en.addListener(o),[]),l}function Jy(l,o){return o?l.sessionToken&&l.sessionToken!==o?{action:"drop",reason:"token-mismatch"}:!l.sessionToken&&l.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:l.sessionToken??o}:{action:"defer"}}function Wy(l){return{"Content-Type":"application/json","X-Session-Token":l}}const yh=5,Fy=1e3,Py=6e4;class Iy{constructor(){wt(this,"listeners",new Set);wt(this,"isSyncing",!1);wt(this,"pendingCount",0);wt(this,"lastSyncTime");wt(this,"lastError");wt(this,"syncIntervalId");wt(this,"handleNetworkChange",o=>{o&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});en.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{en.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const o=await ic();this.pendingCount=o.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(o){return this.listeners.add(o),o(this.getStatus()),()=>{this.listeners.delete(o)}}notifyListeners(){const o=this.getStatus();this.listeners.forEach(u=>{try{u(o)}catch{}})}async syncAll(){if(!this.isSyncing&&en.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const o=await ic();if(o.length===0)return;const u=o.sort((c,d)=>c.timestamp-d.timestamp);for(const c of u)await this.syncItem(c);this.lastSyncTime=Date.now()}catch(o){this.lastError=o instanceof Error?o.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(o){const u=ig(o);try{const c=await Ca(),d=Jy(u,c);if(d.action==="defer")return;if(d.action==="drop"){await Pl(u.id);return}if(u.type==="upload-picture")await this.syncPictureUpload(u,d.token);else{const h=await fetch(u.endpoint,{method:u.method,headers:Wy(d.token),body:JSON.stringify(u.data)});if(!h.ok){if(h.status===401||h.status===403){const g=await h.json().catch(()=>({}));if(g.code!=="ORIGIN_NOT_ALLOWED"&&(g.code==="SESSION_NOT_FOUND"||g.error?.includes("expired")||g.error?.includes("invalid"))){await Pl(u.id);return}}throw new Error(`HTTP ${h.status}: ${h.statusText}`)}await Pl(u.id)}}catch(c){if(u.retryCount+=1,u.lastError=c instanceof Error?c.message:"Unknown error",u.retryCount>=yh)await Wp(u);else{const d=Math.min(Fy*Math.pow(2,u.retryCount),Py);await Wp(u),await new Promise(h=>setTimeout(h,d))}}}async syncPictureUpload(o,u){try{const c=o.data,{pictureId:d,sessionId:h,endId:g}=c,v=await rg(d);if(!v)throw new Error(`Picture ${d} not found in offline storage`);if(!v.blob)throw new Error(`Picture ${d} has no blob data`);const w=new FormData,m=new File([v.blob],`picture_${d}.jpg`,{type:v.mimeType});w.append("endPicture",m);const b=await fetch(o.endpoint,{method:"POST",headers:{"X-Session-Token":u},body:w});if(!b.ok){const A=await b.text();throw new Error(`HTTP ${b.status}: ${b.statusText} - ${A}`)}const E=await b.json();await og(d),await Pl(o.id)}catch(c){throw c}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const o=await ic();for(const u of o)u.retryCount>=yh&&await Pl(u.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const Mc=new Iy;function ev(){const[l,o]=la.useState(Mc.getStatus());return la.useEffect(()=>Mc.addListener(o),[]),l}function tv(){return Mc.triggerSync()}s.div`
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
`;s.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
`;s.select`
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
`;s.span`
  strong {
    color: #1f2937;
  }
`;s.span`
  font-weight: 600;
  color: ${l=>l.$ahead===null?"#6b7280":l.$ahead?"#059669":"#dc2626"};
`;s.div`
  font-weight: 600;
  color: #1d4ed8;
`;s.div`
  font-size: 12px;
  color: #6b7280;
`;const av=s.button`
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
`,nv=s.div`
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
`,lv=s.div`
  position: relative;
  display: flex;
  align-items: center;
`;y.memo(({currentEnd:l,onSelect:o,fixedDistance:u,className:c,"data-testid":d})=>{const{selectedDistance:h,availableDistances:g,selectDistance:v}=l0(l,o,u),[w,m]=y.useState(!1),b=()=>{m(!0)},E=()=>{m(!1)},A=async O=>{await v(O)};return p.jsxs(lv,{className:c,"data-testid":d,children:[p.jsxs(av,{onClick:b,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${h.label}. Click to change distance.`,title:`Current: ${h.label}`,"data-testid":"distance-selector-button",children:[h.label,p.jsx(nv,{"aria-hidden":"true"})]}),p.jsx(i0,{isOpen:w,selectedDistance:h,availableDistances:g,onSelect:A,onClose:E})]})});function vh(){return!Nc}const iv=(l,o)=>{const[u,c]=y.useState([]),[d,h]=y.useState(!1),[g,v]=y.useState(null),w=y.useRef(new Set),m=y.useCallback(async()=>{if(!(!l||!o)){h(!0),v(null);try{const O=(await ug(o)).map($=>{const C=URL.createObjectURL($.blob);return w.current.add(C),{id:$.id,endId:$.endId,mimeType:$.mimeType,fileSize:$.fileSize,width:$.width||0,height:$.height||0,url:C,createdAt:$.createdAt,updatedAt:$.createdAt}});c(O);const U=vh()}catch(A){const O=A instanceof Error?A.message:"Failed to fetch end pictures";v(O)}finally{h(!1)}}},[l,o]),b=y.useCallback(async A=>{if(!l||!o)return v("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(A.type.toLowerCase())){const U=`Invalid file type: ${A.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return v(U),!1}try{const U=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let $,C;try{const P=await createImageBitmap(A);$=P.width,C=P.height,P.close()}catch{}const _={id:U,endId:o,sessionId:l,blob:A,mimeType:A.type,fileSize:A.size,width:$,height:C,createdAt:Date.now(),isSynced:!1};await sg(_);const H=URL.createObjectURL(A);w.current.add(H);const Y={id:U,endId:o,mimeType:A.type,fileSize:A.size,width:$||0,height:C||0,url:H,createdAt:_.createdAt,updatedAt:_.createdAt};c(P=>[...P,Y]);const V=vh();return!0}catch(U){const $=U instanceof Error?U.message:"Upload failed";return v($),!1}},[l,o]),E=y.useCallback(async A=>{const O=await Ca();if(!O||!l||!o)return v("Missing authentication or session/end information"),!1;try{const $=await(await fetch(`${cg}/sessions/${l}/ends/${o}/pictures/${A}`,{method:"DELETE",headers:{"X-Session-Token":O}})).json();if(!$.success)throw new Error($.error||"Failed to delete picture");return c(C=>{const _=C.find(H=>H.id===A);return _&&_.url.startsWith("blob:")&&(URL.revokeObjectURL(_.url),w.current.delete(_.url)),C.filter(H=>H.id!==A)}),!0}catch(U){const $=U instanceof Error?U.message:"Delete failed";return v($),!1}},[l,o]);return y.useEffect(()=>{m()},[m]),y.useEffect(()=>{const A=w.current;return()=>{A.forEach(O=>{O.startsWith("blob:")&&URL.revokeObjectURL(O)}),A.clear()}},[]),{pictures:u,isLoading:d,error:g,uploadEndPicture:b,deleteEndPicture:E,refetch:m}},x0=({title:l,subtitle:o,showSpinner:u=!1})=>p.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[u&&p.jsxs(p.Fragment,{children:[p.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),p.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),p.jsxs("div",{style:{textAlign:"center"},children:[p.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:l}),o&&p.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:o})]})]}),rv=s.div`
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
`,ov=s.div`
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
`;s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;s.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;s.div`
  font-size: 14px;
  color: #6b7280;
`;s.div`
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
`;s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;s(rv)`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  gap: 12px;
  padding: 12px 16px;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 8px;
    gap: 8px;
  }

  @media (orientation: landscape) and (max-height: 500px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`;s(ov)`
  flex: none;
  grid-area: header;
  position: relative;

  @media (orientation: landscape) and (max-height: 500px) {
    padding: 8px 12px;
    gap: 8px;
  }
`;s.a`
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

  @media (orientation: landscape) and (max-height: 500px) {
    top: 8px;
    right: 12px;
  }
`;s.div`
  grid-area: target;
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  min-width: 0;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Side-column layout: if the column outgrows the screen and it scrolls,
     the target stays one screen tall and in view. */
  @media (orientation: landscape) and (max-height: 500px) {
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 24px);
  }
`;s.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;s.div`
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
`;s.button`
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
`;s.div`
  display: flex;
  align-items: center;
`;s.button`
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
`;s.input`
  display: none;
`;s.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`;s.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`;s.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;s(Jc)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`;s.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`;s.div`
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
`;s.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 0;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid #e5e7eb;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`;s.div`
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
`;s.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`;s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`;s.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;s.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e5e7eb;
`;s.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
`;s.div`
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
`;s.button`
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
`;s.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;s.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;s.div`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  margin-bottom: 24px;
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;s.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;s.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;s.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;s.span`
  color: #9ca3af;
  font-style: italic;
`;s.div`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  margin-bottom: 24px;
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;s.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;s.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;s.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;s.span`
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
`;s.span`
  color: #9ca3af;
  font-style: italic;
`;s.div`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  margin-bottom: 24px;
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;s.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;s.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;s.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;s.span`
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
`;s.span`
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
`;s.div`
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  text-align: center;
`;s.div`
  font-family: 'Courier New', monospace;
  font-size: 16px;
  font-weight: bold;
  color: #374151;
`;s.span`
  color: #9ca3af;
  font-style: italic;
`;s.div`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  margin-bottom: 24px;
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;s.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;s.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;s.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;s.span`
  color: #9ca3af;
  font-style: italic;
`;s.div`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 700px;
  width: 90%;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;s.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;s.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;s.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;s.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;s.span`
  color: #9ca3af;
  font-style: italic;
`;s.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  min-height: 200px;
`;s.img`
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;s.div`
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
`;s.div`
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
`;s.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;s.div`
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;s.span`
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
`;s.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  margin-top: 8px;
`;s.button`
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
`;s.button`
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
`;s.div`
  width: 70px;
  height: 70px;
`;s.span`
  font-size: 10px;
  color: #6b7280;
  font-weight: 500;
  white-space: nowrap;
`;s.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;s.div`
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
`;s.button`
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
`;s.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;s.button`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;s.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;s.input`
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
`;s.select`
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
`;s.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;s.button`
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
`;s.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;s.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;s.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.span`
  font-size: 14px;
  color: #6b7280;
`;s.table`
  width: 100%;
  border-collapse: collapse;
`;s.thead`
  background: #f9fafb;
`;s.tbody``;s.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;s.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;s.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;s.span`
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
`;s.button`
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
`;s.button`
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
`;s.div`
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
`;s.button`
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
`;s.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;s.div`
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
`;s.span`
  font-size: 14px;
  color: #6b7280;
`;s.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;s.button`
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
`;s.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;s.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;s.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;s.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;s.div`
  @media (max-width: 768px) {
    display: none;
  }
`;s.div`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;s.div`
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
`;s.button`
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
`;s.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;s.button`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;s.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;s.input`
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
`;s.select`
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
`;s.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;s.button`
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
`;s.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;s.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;s.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.span`
  font-size: 14px;
  color: #6b7280;
`;s.table`
  width: 100%;
  border-collapse: collapse;
`;s.thead`
  background: #f9fafb;
`;s.tbody``;s.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;s.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;s.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;s.span`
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
`;s.div`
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
`;s.span`
  font-size: 14px;
  color: #6b7280;
`;s.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;s.button`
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
`;s.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;s.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;s.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;s.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;s.div`
  @media (max-width: 768px) {
    display: none;
  }
`;s.div`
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
`;s.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;s.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;s.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;s.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;s.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
`;s.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;s.div`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
`;s.button`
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
`;s.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;s.th`
  text-align: left;
  padding: 12px;
  background: #f9fafb;
  border-bottom: 2px solid #e5e7eb;
  color: #6b7280;
  font-weight: 600;
`;s.td`
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  color: #1f2937;
`;s.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;

  ${l=>{switch(l.$variant){case"success":return"background: #d1fae5; color: #065f46;";case"warning":return"background: #fef3c7; color: #92400e;";case"error":return"background: #fee2e2; color: #991b1b;"}}}
`;s.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
`;s.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 60px;
`;s.div`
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
`;s.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;s.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${l=>{switch(l.$status){case"online":return"#10b981";case"offline":return"#ef4444";case"checking":return"#f59e0b"}}};
  box-shadow: 0 0 8px
    ${l=>{switch(l.$status){case"online":return"rgba(16, 185, 129, 0.6)";case"offline":return"rgba(239, 68, 68, 0.6)";case"checking":return"rgba(245, 158, 11, 0.6)"}}};
`;s.nav`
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
`;s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;s.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;s.span`
  background: #ef4444;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;s.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;s.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;s.button`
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
`;s.button`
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
`;s.button`
  display: none;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #374151;

  @media (max-width: 768px) {
    display: block;
  }
`;s.div`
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
`;s.div`
  width: 280px;
  height: 100%;
  background: white;
  padding: 20px;
  box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
  overflow-y: auto;
`;s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;s.h2`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;s.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #6b7280;
`;s.button`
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
`;s.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin: 20px;
`;s.div`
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
`;s.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 400px;
  width: 90%;
  margin: 20px;
`;s.h3`
  font-size: 18px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;s.input`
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
`;s.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;const uv=Oh`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,cv=Oh`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,sv=s.div`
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
  animation: ${l=>l.$isExiting?cv:uv} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,fv=s.span`
  font-size: 16px;
  color: white;
`,dv=({message:l,isVisible:o,onClose:u,duration:c=1e3})=>{const[d,h]=y.useState(!1);return y.useEffect(()=>{if(o){h(!1);const g=setTimeout(()=>{h(!0),setTimeout(u,300)},c);return()=>clearTimeout(g)}},[o,c,u]),o?p.jsxs(sv,{$isVisible:o,$isExiting:d,"data-testid":"toast-notification",children:[p.jsx(fv,{children:"✓"}),l]}):null};function pv(){const l=Ky(),o=ev(),[u,c]=la.useState(!1);la.useEffect(()=>{if(o.pendingCount>0||o.isSyncing)c(!0);else{const h=setTimeout(()=>c(!1),3e3);return()=>clearTimeout(h)}},[o.pendingCount,o.isSyncing]);const d=()=>{tv()};return l&&!u?null:p.jsxs("div",{className:"offline-indicator",children:[!l&&p.jsxs("div",{className:"network-status offline",children:[p.jsx("span",{className:"status-icon",children:"⚠️"}),p.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),u&&p.jsxs("div",{className:`sync-status ${o.isSyncing?"syncing":o.lastError?"error":"pending"}`,children:[o.isSyncing&&p.jsxs(p.Fragment,{children:[p.jsx("span",{className:"sync-icon spinning",children:"🔄"}),p.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!o.isSyncing&&o.pendingCount>0&&p.jsxs(p.Fragment,{children:[p.jsx("span",{className:"sync-icon",children:"📤"}),p.jsxs("span",{className:"sync-text",children:[o.pendingCount," item",o.pendingCount!==1?"s":""," pending sync"]}),l&&p.jsx("button",{className:"retry-button",onClick:d,"aria-label":"Retry sync",children:"Retry"})]}),!o.isSyncing&&o.pendingCount===0&&o.lastSyncTime&&p.jsxs(p.Fragment,{children:[p.jsx("span",{className:"sync-icon",children:"✅"}),p.jsx("span",{className:"sync-text",children:"All data synced"})]}),o.lastError&&p.jsxs("span",{className:"sync-error",title:o.lastError,children:["Error: ",o.lastError]})]})]})}function wh(l){return l.url}function hv(){const[l,o]=y.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});y.useEffect(()=>{let d=!0;const h=async v=>{if(en.isOnline)try{performance.mark("init-data-fetch-start");const[w,m]=await Promise.allSettled([Bt.getProfile(),Bt.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!d)return;if(w.status==="rejected"){const O=w.reason;if(O instanceof Error&&(O.message.includes("401")||O.message.includes("Unauthorized")||O.message.includes("Invalid session token")||O.message.toLowerCase().includes("invalid token"))){fg(),d&&o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const b=w.status==="fulfilled"&&w.value?{...w.value,createdAt:w.value.createdAt||Date.now(),updatedAt:w.value.updatedAt||Date.now()}:null,E=m.status==="fulfilled"&&m.value?m.value:null,A=E?wh(E):null;if(!d)return;o({isInitialized:!0,isLoading:!1,profile:b,profilePictureUrl:A,profilePictureMetadata:E,sessionToken:v}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),A&&v&&Tc(A,v).catch(O=>{})}catch{if(!d)return;o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:v})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const v=await Ca();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),d&&(o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:v}),en.isOnline&&(v?h(v).catch(w=>{}):Bt.getProfile().then(async()=>{const w=await Ca();w&&d&&await h(w)}).catch(w=>{})))})(),()=>{d=!1}},[]);const u=y.useCallback(async()=>{try{const d=await Bt.getProfile();if(d){const h={...d,createdAt:d.createdAt||Date.now(),updatedAt:d.updatedAt||Date.now()};o(g=>({...g,profile:h}))}else o(h=>({...h,profile:null}))}catch{o(h=>({...h,profile:null}))}},[]),c=y.useCallback(async()=>{try{const d=await Bt.getProfilePictureMetadata();if(d){const h=wh(d);o(v=>({...v,profilePictureUrl:h,profilePictureMetadata:d}));const g=await Ca();g&&Tc(h,g).catch(v=>{})}else o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}catch{o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...l,refreshProfile:u,refreshProfilePicture:c}}function xv({children:l}){const o=hv();return p.jsx(Fh.Provider,{value:o,children:l})}const m0=Uc.localNoteDismissedKey,mv=s.div`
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
`,gv=s.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function bv(){try{return localStorage.getItem(m0)==="1"}catch{return!1}}function yv(){const[l,o]=y.useState(bv);if(l)return null;const u=()=>{try{localStorage.setItem(m0,"1")}catch{}o(!0)};return p.jsxs(mv,{role:"note","data-testid":"local-mode-note",children:[p.jsx("span",{children:r0}),p.jsx(gv,{type:"button",onClick:u,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const te={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},Ic=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],Ze=25,vv={segment:0,multiplier:0,score:0,isMiss:!0};function Xn(l,o){return{segment:l,multiplier:o,score:l*o,isMiss:!1}}function g0(l,o){return(Math.atan2(l,-o)*180/Math.PI+360)%360}function es(l,o){const u=Math.hypot(l,o);if(u<=te.innerBull)return Xn(Ze,2);if(u<=te.outerBull)return Xn(Ze,1);if(u>te.doubleOuter)return vv;const c=Math.floor((g0(l,o)+9)%360/18)%20,d=Ic[c];return u<te.trebleInner?Xn(d,1):u<=te.trebleOuter?Xn(d,3):u<te.doubleInner?Xn(d,1):Xn(d,2)}function tn(l){return l.multiplier===0||l.segment===0?"Miss":l.segment===Ze?l.multiplier===2?"Bull":"25":l.multiplier===3?`T${l.segment}`:l.multiplier===2?`D${l.segment}`:String(l.segment)}function b0(l){const o=Ic.indexOf(l);if(o<0)throw new Error(`No segment ${l}`);return o*18}function wv(l){return l.segment===Ze?l.multiplier===2?[0,te.innerBull]:[te.innerBull,te.outerBull]:l.multiplier===3?[te.trebleInner,te.trebleOuter]:l.multiplier===2?[te.doubleInner,te.doubleOuter]:[te.trebleOuter,te.doubleInner]}function ni(l,o){const u=o*Math.PI/180;return{x:l*Math.sin(u),y:-l*Math.cos(u)}}function y0(l){if(l.segment===Ze||l.segment===0)return{x:0,y:0};const[o,u]=wv(l);return ni((o+u)/2,b0(l.segment))}function Sv(l,o,u){const c=es(l,o);if(c.segment===u.segment&&c.multiplier===u.multiplier)return{x:l,y:o};const d=Math.hypot(l,o),h=g0(l,o),g=.05,v=(O,U,$)=>Math.min(Math.max(O,U+g),$-g);if(u.multiplier===0||u.segment===0)return ni(te.doubleOuter+1,h);if(u.segment===Ze){const[O,U]=u.multiplier===2?[0,te.innerBull]:[te.innerBull,te.outerBull];return ni(v(d,O,U),h)}const w=b0(u.segment),m=(h-w+540)%360-180,b=w+Math.min(Math.max(m,-8.5),8.5);if(u.multiplier===1){const O=v(d,te.outerBull,te.trebleInner),U=v(d,te.trebleOuter,te.doubleInner);return ni(Math.abs(O-d)<=Math.abs(U-d)?O:U,b)}const[E,A]=u.multiplier===3?[te.trebleInner,te.trebleOuter]:[te.doubleInner,te.doubleOuter];return ni(v(d,E,A),b)}const Ut={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},Zn=te.radius;function ai(l,o){const u=o*Math.PI/180;return`${(l*Math.sin(u)).toFixed(4)} ${(-l*Math.cos(u)).toFixed(4)}`}function zv(l,o,u,c){return`M${ai(l,u)} L${ai(o,u)} A${o} ${o} 0 0 1 ${ai(o,c)} L${ai(l,c)} A${l} ${l} 0 0 0 ${ai(l,u)} Z`}function Sh(l){const o=te.doubleOuter+2.7,u=l*Math.PI/180;return{x:o*Math.sin(u),y:-o*Math.cos(u)}}const Ev=[{r0:te.outerBull,r1:te.trebleInner,scoring:!1,name:"s"},{r0:te.trebleInner,r1:te.trebleOuter,scoring:!0,name:"t"},{r0:te.trebleOuter,r1:te.doubleInner,scoring:!1,name:"s"},{r0:te.doubleInner,r1:te.doubleOuter,scoring:!0,name:"d"}],jv=la.memo(function(){return p.jsxs("g",{children:[p.jsx("circle",{r:Zn,fill:Ut.surround}),Ic.map((o,u)=>{const c=u*18-9,d=u*18+9,h=u%2===0;return p.jsxs("g",{children:[Ev.map(({r0:g,r1:v,scoring:w,name:m})=>p.jsx("path",{d:zv(g,v,c,d),fill:w?h?Ut.red:Ut.green:h?Ut.black:Ut.cream,stroke:Ut.wire,strokeWidth:.05},`${m}${g}`)),p.jsx("text",{x:Sh(u*18).x,y:Sh(u*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:o})]},o)}),p.jsx("circle",{r:te.outerBull,fill:Ut.green,stroke:Ut.wire,strokeWidth:.05}),p.jsx("circle",{r:te.innerBull,fill:Ut.red,stroke:Ut.wire,strokeWidth:.05})]})}),Tv=({size:l,darts:o,aim:u,onThrow:c,disabled:d})=>{const h=y.useRef(null),g=y.useCallback(w=>{if(d||!c||!h.current)return;const m=h.current.getScreenCTM();if(!m)return;const b=new DOMPoint(w.clientX,w.clientY).matrixTransform(m.inverse());c(b.x,b.y)},[d,c]),v=y.useMemo(()=>u?y0(u):null,[u]);return p.jsxs("svg",{ref:h,"data-testid":"dartboard","data-board-radius-cm":Zn,viewBox:`${-Zn} ${-Zn} ${2*Zn} ${2*Zn}`,width:l,height:l,onClick:g,style:{cursor:d?"default":"crosshair",touchAction:"manipulation",display:"block"},role:"img","aria-label":"Dartboard",children:[p.jsx(jv,{}),v&&u&&p.jsxs("g",{"data-testid":"aim-marker","aria-label":`Aiming at ${tn(u)}`,children:[p.jsx("circle",{cx:v.x,cy:v.y,r:.9,fill:"none",stroke:"#facc15",strokeWidth:.18}),p.jsx("path",{d:`M${v.x-1.4} ${v.y} H${v.x+1.4} M${v.x} ${v.y-1.4} V${v.y+1.4}`,stroke:"#facc15",strokeWidth:.12})]}),o.map((w,m)=>{const b=m===o.length-1;return p.jsx("g",{"data-testid":"dart-marker","data-label":w.label,children:p.jsx("circle",{cx:w.x,cy:w.y,r:b?.55:.45,fill:b?"#3b82f6":"#60a5fa",stroke:"#ffffff",strokeWidth:.15})},w.id)})]})},Av=s.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,kv=s.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Mv=s.h2`
  margin: 0;
  font-size: 16px;
  color: #1f2937;
`,bc=s.div`
  display: flex;
  gap: 6px;
`,Dv=s.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
`,Qn=s.button`
  flex: 1;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid ${l=>l.$active?"#14532d":"#d1d5db"};
  background: ${l=>l.$active?"#14532d":"#f9fafb"};
  color: ${l=>l.$active?"#ffffff":"#1f2937"};
  cursor: pointer;
`,Rv=s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,Ov=s.div`
  font-size: 22px;
  font-weight: 800;
  color: #14532d;
`,Cv=[{value:1,label:"Single"},{value:2,label:"Double"},{value:3,label:"Treble"}],zh=({title:l,initial:o,allowMiss:u,onPick:c,onClose:d,testId:h})=>{const[g,v]=y.useState(o.segment||20),[w,m]=y.useState(o.multiplier||1),b={segment:g,multiplier:g===Ze&&w===3?2:w};return p.jsx(Av,{onClick:d,"data-testid":h,children:p.jsxs(kv,{onClick:E=>E.stopPropagation(),children:[p.jsx(Mv,{children:l}),p.jsx(bc,{children:Cv.map(E=>p.jsx(Qn,{$active:b.multiplier===E.value,disabled:g===Ze&&E.value===3,onClick:()=>m(E.value),"data-testid":`pick-multiplier-${E.value}`,children:E.label},E.value))}),p.jsx(Dv,{children:Array.from({length:20},(E,A)=>A+1).map(E=>p.jsx(Qn,{$active:g===E,onClick:()=>v(E),"data-testid":`pick-segment-${E}`,children:E},E))}),p.jsxs(bc,{children:[p.jsx(Qn,{$active:g===Ze,onClick:()=>v(Ze),"data-testid":"pick-segment-25",children:"Bull (25 / 50)"}),u&&p.jsx(Qn,{onClick:()=>c({segment:0,multiplier:0}),"data-testid":"pick-miss",children:"Miss"})]}),p.jsxs(Rv,{children:[p.jsx(Ov,{"data-testid":"pick-preview",children:tn(b)}),p.jsxs(bc,{children:[p.jsx(Qn,{onClick:d,children:"Cancel"}),p.jsx(Qn,{$active:!0,onClick:()=>c(b),"data-testid":"pick-confirm",children:"OK"})]})]})]})})},Uv=s.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,Nv=s.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow: auto;
`,Bv=s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`,_v=s.h2`
  margin: 0;
  font-size: 18px;
  color: #14532d;
`,Lv=s.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,$v=s.div`
  display: flex;
  gap: 16px;
  font-size: 13px;

  a {
    color: #6b7280;
  }
`,Hv=({onClose:l})=>p.jsx(Uv,{onClick:l,"data-testid":"darts-menu",children:p.jsxs(Nv,{onClick:o=>o.stopPropagation(),children:[p.jsxs(Bv,{children:[p.jsx(_v,{children:"Darts"}),p.jsx(Lv,{onClick:l,"aria-label":"Close","data-testid":"darts-menu-close",children:"×"})]}),p.jsx(h0,{}),p.jsxs($v,{children:[p.jsx("a",{href:Nt("/about/"),"data-testid":"about-link",children:"About"}),p.jsx("a",{href:Nt("/../archery/"),"data-testid":"archery-link",children:"Archery app"})]})]})}),qv=3;function Eh(l){return l.multiplier===2}function Yv(l,o){let u=l.start,c=!l.doubleIn,d=!1;const h=[];for(const g of o){const v=u,w=c,m={remainingBefore:v,remainingAfter:v,scored:0,bust:!1,checkout:!1,over:d,remainingBeforeDart:[],openBeforeDart:[]};for(const b of g){if(m.over)break;m.remainingBeforeDart.push(u),m.openBeforeDart.push(c),!c&&Eh(b)&&(c=!0);const E=c?b.segment*b.multiplier:0,A=u-E;(l.doubleOut?A<0||A===1||A===0&&!Eh(b):A<0)?(u=v,c=w,m.bust=!0,m.over=!0):(u=A,u===0&&(m.checkout=!0,m.over=!0,d=!0)),m.remainingBeforeDart.length>=qv&&(m.over=!0)}m.remainingAfter=u,m.scored=v-u,h.push(m)}return{remaining:u,opened:c,visits:h,finished:d}}function Ur(l){return l===50||l>=2&&l<=40&&l%2===0}function Gv(l){const o=l.segment;return o===Ze?4:o===20||o===16?0:o===18||o===12||o===10||o===8?1:o===14||o===6||o===4?2:3}function Xv(l){return l.multiplier===3&&l.segment>=19?0:l.multiplier===3&&l.segment>=10?1.5:l.multiplier===1&&l.segment<=20?2:l.segment===Ze&&l.multiplier===1?3:4}const Dc=[...[20,19,18,17,16,15,14,13,12,11,10].map(l=>({segment:l,multiplier:3})),...Array.from({length:20},(l,o)=>({segment:20-o,multiplier:1})),{segment:Ze,multiplier:1},...[9,8,7,6,5,4,3,2,1].map(l=>({segment:l,multiplier:3})),{segment:Ze,multiplier:2}],Nr=l=>l.segment*l.multiplier;function v0(l,o){if(o<1)return null;if(Ur(l))return[l===50?{segment:Ze,multiplier:2}:{segment:l/2,multiplier:2}];if(o===1)return null;let u=null;for(const c of Dc){const d=l-Nr(c);if(!Ur(d))continue;const h=d===50?{segment:Ze,multiplier:2}:{segment:d/2,multiplier:2},g=Xv(c)+Gv(h);(!u||g<u.cost)&&(u={route:[c,h],cost:g})}if(u)return u.route;if(o>=3)for(const c of Dc){const d=l-Nr(c);if(d<2)continue;const h=v0(d,2);if(h&&h.length===2)return[c,...h]}return null}function w0(l,o){return l<2||l>170?null:v0(l,Math.min(Math.max(o,0),3))}const Qv={segment:20,multiplier:3};function Zv(l,o,u){if(!u)return{segment:20,multiplier:2};const c=w0(l,o);if(c)return c[0];if(l<=60){const d=Dc.find(h=>Nr(h)<l&&Ur(l-Nr(h)));if(d)return d}return Qv}const ii=3;function jh(l,o=u=>u.arrows.length>=ii){if(!l)return null;const u=l.ends,c=Br(l)?.end;if(c&&!o(c))return c;const d=c?u.indexOf(c):-1;return u.slice(d+1).find(h=>h.arrows.length===0)??null}function Br(l){if(!l)return null;for(let o=l.ends.length-1;o>=0;o--){const u=l.ends[o],c=u.arrows[u.arrows.length-1];if(c)return{end:u,arrow:c}}return null}function qr(l){if(l.dart)return{segment:l.dart.segment,multiplier:l.dart.multiplier};const{segment:o,multiplier:u}=es(l.x,l.y);return{segment:o,multiplier:u}}const Vv={mode:"practice"};function Kv(l){return[...l.ends].sort((o,u)=>o.endNumber-u.endNumber)}function el(l){const o=l?.game??Vv,u=l?Kv(l):[];if(o.mode!=="x01"){const m=E=>E.arrows.length>=ii,b=jh(l,m);return{config:o,outcomes:new Map(u.map(E=>[E.id,{scored:E.arrows.reduce((A,O)=>A+O.score,0)}])),isOver:m,next:b,dartsLeft:ii-(b?.arrows.length??0),x01:null,finished:!1}}const c=Yv(o,u.map(m=>m.arrows.map(qr))),d=new Map(u.map((m,b)=>[m.id,c.visits[b]])),h=m=>d.get(m.id)?.over??!1,g=jh(l,h),v=ii-(g?.arrows.length??0),w=new Map;for(const m of u){const b=d.get(m.id);w.set(m.id,{scored:b.scored,remainingBefore:b.remainingBefore,remainingAfter:b.remainingAfter,bust:b.bust,checkout:b.checkout})}return{config:o,outcomes:w,isOver:h,next:g,dartsLeft:v,x01:{state:c,remaining:c.remaining,checkout:c.opened?w0(c.remaining,v):null,aim:Zv(c.remaining,v,c.opened)},finished:c.finished}}function S0(l){return l.mode!=="x01"?"Free practice":`${l.start}${l.doubleIn?" double-in":""}`}const yc=(l,o)=>o>0?l/o:null;function Jv(l,o){return l.segment===o.segment&&l.multiplier===o.multiplier}function z0(l){let o=0,u=0,c=0,d=0,h=0,g=0,v=null;const w={aimed:0,hit:0},m={aimed:0,hit:0},b={count:0,ton80:0,ton40:0,ton:0},E=new Map;let A=0;for(const U of l){const $=el(U),C=[...U.ends].filter(V=>V.arrows.length>0).sort((V,P)=>V.endNumber-P.endNumber);if(C.length===0)continue;A+=1;const _=$.x01,H=_?.state.visits??[],Y=[...U.ends].sort((V,P)=>V.endNumber-P.endNumber);C.forEach((V,P)=>{const xe=$.outcomes.get(V.id),ce=xe?.scored??V.arrows.reduce((W,F)=>W+F.score,0);if(o+=V.arrows.length,u+=ce,b.count+=1,ce===180?b.ton80+=1:ce>=140?b.ton40+=1:ce>=100&&(b.ton+=1),_){P<3&&(c+=V.arrows.length,d+=ce),xe?.checkout&&(h+=1,v=Math.max(v??0,ce));const W=H[Y.indexOf(V)];V.arrows.forEach((F,re)=>{const Me=W?.remainingBeforeDart[re],ve=W?.openBeforeDart[re];Me!==void 0&&ve&&U.game?.mode==="x01"&&U.game.doubleOut&&Ur(Me)&&(g+=1)})}for(const W of V.arrows){const F=W.dart?.aim;if(!F)continue;const re=Jv(qr(W),F);F.multiplier===2?(w.aimed+=1,re&&(w.hit+=1)):F.multiplier===3&&(m.aimed+=1,re&&(m.hit+=1));const Me=tn(F),ve=y0(F),ft=E.get(Me)??{offsets:[],hits:0};ft.offsets.push({x:W.x-ve.x,y:W.y-ve.y}),re&&(ft.hits+=1),E.set(Me,ft)}})}const O=[...E.entries()].map(([U,{offsets:$,hits:C}])=>{const _=dg($.map((H,Y)=>({id:String(Y),x:H.x,y:H.y,score:0,isX:!1,isMiss:!1,timestamp:Y})));return{aim:U,darts:$.length,offsets:$,meanRadius:_.meanRadius,cep:_.cep,radialStdDev:_.radialStdDev,extremeSpread:_.extremeSpread,bias:{x:_.centroid.x,y:_.centroid.y},hits:C}}).sort((U,$)=>$.darts-U.darts||U.aim.localeCompare($.aim));return{sessions:A,darts:o,points:u,threeDartAverage:o>0?u/o*3:null,firstNineAverage:c>0?d/c*3:null,legsWon:h,dartsAtDouble:g,checkoutPercent:yc(h,g),highestCheckout:v,doubles:{...w,rate:yc(w.hit,w.aimed)},trebles:{...m,rate:yc(m.hit,m.aimed)},visits:b,grouping:O}}function Wv(l,o){return o<3?"Not enough darts":l<=1.5?"Excellent":l<=2.5?"Good":l<=4?"Fair":"Wide"}function Fv(l){const o=[];return Math.abs(l.y)>=.05&&o.push(`${Math.abs(l.y).toFixed(1)} cm ${l.y>0?"low":"high"}`),Math.abs(l.x)>=.05&&o.push(`${Math.abs(l.x).toFixed(1)} cm ${l.x>0?"right":"left"}`),o.length>0?o.join(", "):"centred"}const ra="#14532d",ts=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 80px;
  min-height: 100vh;
  background: #f8f9fa;
`,Ia=s.div`
  width: 100%;
  max-width: 820px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`,li=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`,as=s.h1`
  margin: 0;
  font-size: 20px;
  color: ${ra};
`,Oa=s.div`
  font-size: 13px;
  color: #6b7280;
`,Lt=s.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${l=>l.$variant==="primary"?ra:l.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${l=>l.$variant==="primary"?ra:l.$variant==="danger"?"#ef4444":"#ffffff"};
  color: ${l=>l.$variant?"#ffffff":"#1f2937"};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Pv=s.span`
  min-width: 44px;
  text-align: center;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 600;
  background: ${l=>l.$empty?"#f3f4f6":"#dcfce7"};
  color: ${l=>l.$empty?"#9ca3af":ra};
`,Iv=s.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 8px;
`,e2=s.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 14px;
  width: min(640px, 100%);
  max-height: 94vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,t2=s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,a2=s.h2`
  margin: 0;
  font-size: 18px;
  color: ${ra};
`,n2=s.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,l2=s.div`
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
`,i2=s.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`,r2=s.div`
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
`,o2=s.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`,kr=s.p`
  margin: 0;
  font-size: 12px;
  color: #6b7280;
`,Th=(l,o=1)=>l===null?"–":l.toFixed(o),vc=l=>l===null?"–":`${(l*100).toFixed(1)}%`,aa=({label:l,value:o,testId:u})=>p.jsxs(r2,{"data-testid":u,children:[p.jsx("div",{className:"value",children:o}),p.jsx("div",{className:"label",children:l})]}),u2=({group:l})=>p.jsxs("svg",{viewBox:"-6 -6 12 12",width:180,height:180,"data-testid":"grouping-scatter",style:{background:"#f3f4f6",borderRadius:8},children:[p.jsx("circle",{r:l.cep,fill:"rgba(20, 83, 45, 0.15)"}),p.jsx("path",{d:"M-6 0 H6 M0 -6 V6",stroke:"#9ca3af",strokeWidth:.05}),l.offsets.map((u,c)=>p.jsx("circle",{cx:Math.max(-6,Math.min(6,u.x)),cy:Math.max(-6,Math.min(6,u.y)),r:.22,fill:"#3b82f6","data-testid":"grouping-dart"},c)),p.jsx("circle",{cx:l.bias.x,cy:l.bias.y,r:.35,fill:"none",stroke:"#dc2626",strokeWidth:.12})]});async function c2(){const l=st(),{sessions:o}=await l.getSessions({limit:1e4});return Promise.all(o.map(async u=>await l.getSession(u.id)))}function s2(l,o){if(o==="all")return!0;const u=l.game??{mode:"practice"};return o==="practice"?u.mode==="practice":u.mode==="x01"&&String(u.start)===o}const f2=({onClose:l})=>{const[o,u]=y.useState(null),[c,d]=y.useState("all"),[h,g]=y.useState(0),[v,w]=y.useState(null);y.useEffect(()=>{c2().then(u,E=>{u([])})},[]);const m=y.useMemo(()=>{const E=(o??[]).filter(A=>A.arrowCount>0&&s2(A,c)).slice(0,h||void 0);return z0(E)},[o,c,h]),b=m.grouping.find(E=>E.aim===v)??m.grouping[0]??null;return p.jsx(Iv,{onClick:l,"data-testid":"darts-stats",children:p.jsxs(e2,{onClick:E=>E.stopPropagation(),children:[p.jsxs(t2,{children:[p.jsx(a2,{children:"Stats"}),p.jsx(n2,{onClick:l,"aria-label":"Close","data-testid":"stats-close",children:"×"})]}),p.jsxs(l2,{children:[p.jsxs("select",{value:c,onChange:E=>d(E.target.value),"data-testid":"stats-game-filter","aria-label":"Game",children:[p.jsx("option",{value:"all",children:"All games"}),p.jsx("option",{value:"practice",children:"Free practice"}),p.jsx("option",{value:"501",children:"501"}),p.jsx("option",{value:"301",children:"301"})]}),p.jsxs("select",{value:h,onChange:E=>g(Number(E.target.value)),"data-testid":"stats-range-filter","aria-label":"Sessions",children:[p.jsx("option",{value:0,children:"All sessions"}),p.jsx("option",{value:1,children:"Last session"}),p.jsx("option",{value:5,children:"Last 5 sessions"}),p.jsx("option",{value:10,children:"Last 10 sessions"})]})]}),o===null?p.jsx(kr,{children:"Loading…"}):p.jsxs(p.Fragment,{children:[p.jsxs(kr,{"data-testid":"stats-scope",children:[m.sessions," session",m.sessions===1?"":"s"," ·"," ",m.darts," darts"]}),p.jsxs(i2,{children:[p.jsx(aa,{label:"3-dart average",value:Th(m.threeDartAverage,2),testId:"stat-3da"}),p.jsx(aa,{label:"First 9 average (x01)",value:Th(m.firstNineAverage,2),testId:"stat-first9"}),p.jsx(aa,{label:`Checkout % (${m.legsWon}/${m.dartsAtDouble} darts at double)`,value:vc(m.checkoutPercent),testId:"stat-checkout"}),p.jsx(aa,{label:"Highest checkout",value:m.highestCheckout===null?"–":String(m.highestCheckout),testId:"stat-high-checkout"}),p.jsx(aa,{label:`Doubles hit (${m.doubles.hit}/${m.doubles.aimed} aimed)`,value:vc(m.doubles.rate),testId:"stat-doubles"}),p.jsx(aa,{label:`Trebles hit (${m.trebles.hit}/${m.trebles.aimed} aimed)`,value:vc(m.trebles.rate),testId:"stat-trebles"}),p.jsx(aa,{label:"180s",value:String(m.visits.ton80),testId:"stat-180"}),p.jsx(aa,{label:"140+",value:String(m.visits.ton40),testId:"stat-140"}),p.jsx(aa,{label:"100+",value:String(m.visits.ton),testId:"stat-100"})]}),b?p.jsxs(o2,{"data-testid":"grouping",children:[p.jsx(u2,{group:b}),p.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[p.jsxs("label",{children:["Aimed at"," ",p.jsx("select",{value:b.aim,onChange:E=>w(E.target.value),"data-testid":"grouping-aim",children:m.grouping.map(E=>p.jsxs("option",{value:E.aim,children:[E.aim," (",E.darts,")"]},E.aim))})]}),p.jsx("strong",{"data-testid":"grouping-assessment",children:Wv(b.meanRadius,b.darts)}),p.jsxs("span",{"data-testid":"grouping-bias",children:["Bias: ",Fv(b.bias)]}),p.jsxs("span",{"data-testid":"grouping-hits",children:["In the bed: ",b.hits,"/",b.darts]}),p.jsxs("span",{children:["Mean radius ",b.meanRadius.toFixed(1)," cm"]}),p.jsxs("span",{children:["CEP ",b.cep.toFixed(1)," cm"]}),p.jsxs("span",{children:["Radial SD ",b.radialStdDev.toFixed(1)," cm"]}),p.jsxs("span",{children:["Extreme spread ",b.extremeSpread.toFixed(1)," cm"]})]})]}):p.jsx(kr,{children:"Grouping needs darts with an aim point."}),p.jsx(kr,{children:"Busted visits count as darts thrown that score 0. Checkout % = legs won / darts thrown at a double on a one-dart finish (2–40 even, or the bull). Grouping uses each dart's offset from the middle of the bed it was aimed at; the red ring is the bias and the shaded disc the CEP (half the darts). The assessment thresholds are provisional."})]})]})})},d2=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
`,wc=s.button`
  text-align: left;
  padding: 12px 14px;
  border-radius: 10px;
  border: 2px solid ${l=>l.$active?ra:"#e5e7eb"};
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
`,p2=s.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`,h2=({onStart:l,menu:o})=>{const[u,c]=y.useState("practice"),[d,h]=y.useState(!1),g=()=>{l(u==="practice"?{mode:"practice"}:{mode:"x01",start:u==="501"?501:301,doubleIn:u==="301"&&d,doubleOut:!0})};return p.jsx(ts,{children:p.jsxs(Ia,{"data-testid":"game-setup",children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[p.jsxs("div",{children:[p.jsx(as,{children:"Darts"}),p.jsx(Oa,{children:"Choose a game"})]}),o]}),p.jsxs(d2,{children:[p.jsxs(wc,{$active:u==="practice",onClick:()=>c("practice"),"data-testid":"game-practice",children:[p.jsx("strong",{children:"Free practice"}),p.jsx("span",{children:"Throw at an aim point of your choice (T20, D16, Bull…)"})]}),p.jsxs(wc,{$active:u==="501",onClick:()=>c("501"),"data-testid":"game-501",children:[p.jsx("strong",{children:"501"}),p.jsx("span",{children:"Double-out: finish exactly on zero with a double"})]}),p.jsxs(wc,{$active:u==="301",onClick:()=>c("301"),"data-testid":"game-301",children:[p.jsx("strong",{children:"301"}),p.jsx("span",{children:"Double-out; double-in optional"})]})]}),u==="301"&&p.jsxs(p2,{children:[p.jsx("input",{type:"checkbox",checked:d,onChange:v=>h(v.target.checked),"data-testid":"game-double-in"}),"Double-in (points count from the first double)"]}),p.jsx(Lt,{$variant:"primary",onClick:g,"data-testid":"game-start",children:"Start"})]})})};function Ah(l,o,u,c){const d=u.segment*u.multiplier;return{x:l,y:o,score:d,isX:!1,isMiss:u.multiplier===0,timestamp:c,dart:u}}async function Rc(l){return await st().getSession(l)}async function x2(l){let o=await Rc(l);const u=el(o);let c=!1;for(const d of o.ends){const h=u.outcomes.get(d.id);h&&JSON.stringify(h)!==JSON.stringify(d.visit)&&(await st().updateEnd(l,d.id,{visit:h}),c=!0)}return u.finished&&!o.isComplete&&(await st().updateSession(l,{isComplete:!0,endTime:Date.now()}),c=!0),c&&(o=await Rc(l)),o}async function kh(l){return l.isComplete?el(l).finished?(await st().updateSession(l.id,{isComplete:!1}),!0):!1:!0}function m2(){const[l,o]=y.useState(null),[u,c]=y.useState(!0),[d,h]=y.useState(null),g=y.useRef(Promise.resolve()),v=y.useRef(null),w=y.useCallback(C=>{v.current=C,o(C)},[]),m=y.useCallback(C=>{const _=async()=>{try{const H=await C(v.current);w(H?await x2(H):null),h(null)}catch{h("Could not save the last change.")}};g.current=g.current.then(_,_)},[w]);y.useEffect(()=>{let C=!1;return(async()=>{try{const{sessions:_}=await st().getSessions({limit:1}),H=_[0];!C&&H&&!H.isComplete&&w(await Rc(H.id))}catch{}finally{C||c(!1)}})(),()=>{C=!0}},[w]);const b=y.useCallback(C=>{m(async()=>(await st().createSession({game:C})).id)},[m]),E=y.useCallback((C,_,H=null)=>{const Y=Date.now();m(async V=>{const P=st();if(V?.isComplete)return V.id;const xe=V?.id??(await P.createSession({game:{mode:"practice"}})).id,ce=el(V),W=ce.next??await P.createEnd(xe,{}),{segment:F,multiplier:re}=es(C,_),Me=ce.x01?ce.x01.aim:H;return await P.addArrow(W.id,Ah(C,_,{segment:F,multiplier:re,aim:Me},Y)),xe})},[m]),A=y.useCallback(()=>{m(async C=>{if(!C)return null;const _=Br(C);return!_||!await kh(C)||await st().removeArrow(_.arrow.id),C.id})},[m]),O=y.useCallback(C=>{m(async _=>{const H=Br(_);if(!_||!H||!await kh(_))return _?.id??null;const Y=Sv(H.arrow.x,H.arrow.y,C),V=st();return await V.removeArrow(H.arrow.id),await V.addArrow(H.end.id,Ah(Y.x,Y.y,{segment:C.segment,multiplier:C.multiplier,aim:H.arrow.dart?.aim??null,edited:!0},H.arrow.timestamp)),_.id})},[m]),U=y.useCallback(()=>{m(async C=>C?(await st().updateSession(C.id,{isComplete:!0,endTime:Date.now()}),C.id):null)},[m]),$=y.useCallback(()=>{m(async()=>null)},[m]);return{session:l,isLoading:u,error:d,startSession:b,throwDart:E,undo:A,editLastDart:O,finishSession:U,newSession:$}}function g2(l){const[o,u]=y.useState(new Map),c=y.useRef([]),d=y.useCallback(async()=>{if(!l){u(new Map);return}const h=await pg(l);c.current.forEach(v=>URL.revokeObjectURL(v)),c.current=[];const g=new Map;for(const v of h.sort((w,m)=>w.createdAt-m.createdAt)){const w=URL.createObjectURL(v.blob);c.current.push(w),g.set(v.endId,[...g.get(v.endId)??[],w])}u(g)},[l]);return y.useEffect(()=>{d()},[d]),y.useEffect(()=>()=>{c.current.forEach(h=>URL.revokeObjectURL(h))},[]),{pictures:o,refresh:d}}const b2=s.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${ra};
`,y2=s.div`
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 15px;
  color: #374151;
`,v2=s.div`
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #111827;
`,Mh=s.div`
  font-size: 15px;
  font-weight: 600;
  color: ${ra};
`,E0=s.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${l=>l.$tone==="bust"?"#dc2626":ra};
`,j0=s.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`,w2=s.div`
  color: #b91c1c;
  font-size: 13px;
`,S2=s.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,z2=s.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`,E2=s.img`
  width: 72px;
  height: 54px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
`;function Dh(){return Math.max(240,Math.min(window.innerWidth-16,window.innerHeight-300,640))}function Oc(l){return tn(qr(l))}const j2={segment:20,multiplier:3};function T2(l){const o=z0([l]).threeDartAverage;return o===null?"–":o.toFixed(2)}const A2=({onMenu:l,onStats:o})=>p.jsxs("div",{style:{display:"flex",gap:6},children:[p.jsx(Lt,{onClick:o,"data-testid":"darts-stats-button",children:"📊 Stats"}),p.jsx(Lt,{onClick:l,"data-testid":"darts-menu-button",children:"☰ Menu"})]}),T0=({visit:l,outcome:o})=>{const u=o?.bust,c=l?.arrows??[];return p.jsxs(y2,{"data-testid":"visit-strip",children:[Array.from({length:ii},(d,h)=>{const g=c[h];return p.jsx(Pv,{$empty:!g,"data-testid":"visit-slot",children:g?Oc(g):"·"},h)}),p.jsx("strong",{"data-testid":"visit-total",children:o?.scored??c.reduce((d,h)=>d+h.score,0)}),u&&p.jsx(E0,{$tone:"bust","data-testid":"visit-bust",children:"BUST"})]})},k2=({session:l,pictures:o,onUndo:u,onNew:c,menu:d})=>{const h=el(l),g=[...l.ends].filter(m=>m.arrows.length>0).sort((m,b)=>m.endNumber-b.endNumber),v=g.reduce((m,b)=>m+b.arrows.length,0),w=g.find(m=>h.outcomes.get(m.id)?.checkout);return p.jsxs(ts,{children:[p.jsx(Ia,{"data-testid":"darts-summary",children:p.jsxs(li,{children:[p.jsxs("div",{children:[p.jsx(as,{children:h.finished?p.jsx("span",{"data-testid":"leg-won",children:"Leg won!"}):"Session complete"}),p.jsxs(Oa,{"data-testid":"summary-game",children:[S0(h.config)," · ",g.length," visits · ",v," darts",w&&` · checkout ${h.outcomes.get(w.id).scored}`]}),p.jsxs(Oa,{"data-testid":"summary-average",children:["3-dart average ",T2(l)]})]}),d]})}),p.jsx(Ia,{children:p.jsx(S2,{children:g.map(m=>{const b=h.outcomes.get(m.id);return p.jsxs(z2,{"data-testid":"summary-visit",children:[p.jsxs(Oa,{children:["Visit ",m.endNumber]}),p.jsx(T0,{visit:m,outcome:b}),b?.checkout&&p.jsx(E0,{$tone:"win",children:"Checkout"}),(o.get(m.id)??[]).map(E=>p.jsx(E2,{src:E,alt:`Visit ${m.endNumber}`,"data-testid":"visit-picture"},E))]},m.id)})})}),p.jsxs(j0,{children:[h.finished&&p.jsx(Lt,{onClick:u,"data-testid":"summary-undo",children:"Undo last dart"}),p.jsx(Lt,{$variant:"primary",onClick:c,"data-testid":"darts-new-game",children:"New game"})]})]})},M2=()=>{const{session:l,isLoading:o,error:u,startSession:c,throwDart:d,undo:h,editLastDart:g,finishSession:v,newSession:w}=m2(),[m,b]=y.useState(Dh),[E,A]=y.useState(!1),[O,U]=y.useState(!1),[$,C]=y.useState(!1),[_,H]=y.useState(!1),[Y,V]=y.useState(j2),[P,xe]=y.useState(!1),ce=y.useRef(null);y.useEffect(()=>{const ie=()=>b(Dh());return window.addEventListener("resize",ie),()=>window.removeEventListener("resize",ie)},[]);const W=y.useMemo(()=>el(l),[l]),F=Br(l),re=F?.end,Me=W.next?W.next.endNumber:(re?.endNumber??0)+1,ve=l?.id??null,ft=F?.arrow.dart?.aim;y.useEffect(()=>{ft&&V(ft)},[ve]);const{pictures:At,refresh:et}=g2(ve),{uploadEndPicture:R}=iv(ve??"",re?.id??""),q=y.useMemo(()=>(re?.arrows??[]).map(ie=>({id:ie.id,x:ie.x,y:ie.y,label:Oc(ie)})),[re]),G=p.jsx(A2,{onMenu:()=>C(!0),onStats:()=>H(!0)}),I=p.jsxs(p.Fragment,{children:[$&&p.jsx(Hv,{onClose:()=>C(!1)}),_&&p.jsx(f2,{onClose:()=>H(!1)})]});if(o)return p.jsx(x0,{title:"Loading Darts...",showSpinner:!0});if(!l)return p.jsxs(p.Fragment,{children:[p.jsx(h2,{onStart:c,menu:G}),I]});if(l.isComplete)return p.jsxs(p.Fragment,{children:[p.jsx(k2,{session:l,pictures:At,onUndo:h,onNew:w,menu:G}),I]});const se=W.config.mode!=="x01",Oe=W.x01?W.x01.aim:Y,we=re?At.get(re.id)?.length??0:0,de=async ie=>{const Ve=ie.target.files?.[0];if(ie.target.value="",!(!Ve||!re)){xe(!0);try{await R(Ve),await et()}finally{xe(!1)}}};return p.jsxs(ts,{children:[p.jsx(Ia,{children:p.jsxs(li,{children:[p.jsxs("div",{children:[p.jsx(as,{"data-testid":"game-name",children:S0(W.config)}),p.jsxs(Oa,{children:["Visit ",p.jsx("span",{"data-testid":"visit-number",children:Me})]})]}),G]})}),W.x01?p.jsx(Ia,{"data-testid":"scoreboard",children:p.jsxs(li,{children:[p.jsxs("div",{children:[p.jsx(Oa,{children:"Remaining"}),p.jsx(v2,{"data-testid":"remaining",children:W.x01.remaining})]}),p.jsxs("div",{style:{textAlign:"right"},children:[W.x01.state.opened?W.x01.checkout?p.jsxs(Mh,{"data-testid":"checkout-hint",children:["Checkout: ",W.x01.checkout.map(tn).join(" ")]}):null:p.jsx(Mh,{"data-testid":"double-in-note",children:"Double in: hit a double to start"}),p.jsxs(Oa,{children:["Aiming at"," ",p.jsx("span",{"data-testid":"x01-aim",children:tn(W.x01.aim)})]})]})]})}):p.jsx(Ia,{children:p.jsxs(li,{children:[p.jsx(Oa,{children:"Free practice: tap where each dart landed"}),p.jsxs(Lt,{onClick:()=>U(!0),"data-testid":"aim-button",children:["Aiming at ",p.jsx("span",{"data-testid":"aim-label",children:tn(Y)})," ▾"]})]})}),p.jsx(Ia,{children:p.jsxs(li,{children:[p.jsx(b2,{"data-testid":"last-dart",children:F?Oc(F.arrow):"–"}),p.jsx(T0,{visit:re,outcome:re?W.outcomes.get(re.id):void 0})]})}),p.jsx(Tv,{size:m,darts:q,aim:Oe,onThrow:(ie,Ve)=>d(ie,Ve,se?Y:null)}),p.jsx("span",{hidden:!0,"data-testid":"darts-thrown","data-count":l.arrowCount}),u&&p.jsx(w2,{role:"alert",children:u}),p.jsxs(j0,{children:[p.jsx(Lt,{onClick:h,disabled:!F,"data-testid":"darts-undo",children:"Undo"}),p.jsx(Lt,{onClick:()=>A(!0),disabled:!F,"data-testid":"darts-edit-last",children:"Edit last dart"}),p.jsxs(Lt,{onClick:()=>ce.current?.click(),disabled:!re||P,title:"Take a picture of this visit","data-testid":"visit-photo-button",children:["📷",we>0&&p.jsxs("span",{"data-testid":"visit-photo-count",children:[" ",we]})]}),p.jsx(Lt,{$variant:"danger",onClick:v,disabled:l.arrowCount===0,"data-testid":"darts-finish-session",children:se?"Finish session":"End game"})]}),p.jsx("input",{ref:ce,type:"file",accept:"image/jpeg,image/png,image/webp",capture:"environment",style:{display:"none"},onChange:de,"data-testid":"visit-photo-input"}),I,E&&F&&p.jsx(zh,{title:"Correct the last dart",initial:qr(F.arrow),allowMiss:!0,testId:"edit-dart-picker",onClose:()=>A(!1),onPick:ie=>{A(!1),g(ie)}}),O&&p.jsx(zh,{title:"Aiming at",initial:Y,testId:"aim-picker",onClose:()=>U(!1),onPick:ie=>{U(!1),V(ie)}})]})},Rh=Fm`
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
`,D2=s.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function R2(){const{isInitialized:l,isLoading:o}=Gc(),[u,c]=y.useState({message:"",isVisible:!1});y.useEffect(()=>{const h=g=>{c({message:g.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",h),()=>window.removeEventListener("profileSaveSuccess",h)},[]);const d=()=>{c(h=>({...h,isVisible:!1}))};return!l||o?p.jsxs(p.Fragment,{children:[p.jsx(Rh,{}),p.jsx(x0,{title:"Loading Darts...",showSpinner:!0})]}):p.jsxs(D2,{children:[p.jsx(Rh,{}),p.jsx(pv,{}),p.jsx(yv,{}),p.jsxs(fb,{children:[p.jsx(Ec,{path:"/",element:p.jsx(M2,{})}),p.jsx(Ec,{path:"*",element:p.jsx(cb,{to:"/",replace:!0})})]}),p.jsx(dv,{message:u.message,isVisible:u.isVisible,onClose:d,duration:1e3})]})}function O2(){return p.jsx(xv,{children:p.jsx(R2,{})})}const Cc="/darts/";Ca().catch(l=>{});I1();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${Cc}sw.js`,{scope:Cc}).then(l=>{}).catch(l=>{})});vg.createRoot(document.getElementById("root")).render(p.jsx(y.StrictMode,{children:p.jsx(Ub,{basename:Cc.replace(/\/$/,"")||void 0,children:p.jsx(O2,{})})}));export{_2 as i};
