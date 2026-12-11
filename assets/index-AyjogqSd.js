var Kg=Object.defineProperty;var Jg=(i,o,s)=>o in i?Kg(i,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):i[o]=s;var At=(i,o,s)=>Jg(i,typeof o!="symbol"?o+"":o,s);import{r as w,d as u,R as xa,l as su,m as cu,f as uu}from"./styled-components-BpJn-4eN.js";import{r as Pg,a as d0}from"./react-vendor-9sitkZcQ.js";import{T as no,D as Kc,a as f0,V as fo,p as Nt,b as Fr,g as Xa,S as po,B as Wg,c as Fg,d as Ig,e as eb,n as tb,r as ab,f as nb,l as ib,u as lb,h as p0,i as ho,s as rb,O as h0,t as zh,I as du,j as Cc,k as ob,m as yl,o as Eh,q as sb,v as cb,w as ub,A as db,x as fb,y as pb,z as hb,C as mb,L as xb,E as gb}from"./utils-D27PZTT9.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const g of h.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&c(g)}).observe(document,{childList:!0,subtree:!0});function s(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(f){if(f.ep)return;f.ep=!0;const h=s(f);fetch(f.href,h)}})();var Oc={exports:{}},vl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jh;function bb(){if(jh)return vl;jh=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function s(c,f,h){var g=null;if(h!==void 0&&(g=""+h),f.key!==void 0&&(g=""+f.key),"key"in f){h={};for(var y in f)y!=="key"&&(h[y]=f[y])}else h=f;return f=h.ref,{$$typeof:i,type:c,key:g,ref:f!==void 0?f:null,props:h}}return vl.Fragment=o,vl.jsx=s,vl.jsxs=s,vl}var kh;function yb(){return kh||(kh=1,Oc.exports=bb()),Oc.exports}var d=yb(),Nc={exports:{}},wl={},$c={exports:{}},Uc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Th;function vb(){return Th||(Th=1,(function(i){function o(N,G){var K=N.length;N.push(G);e:for(;0<K;){var se=K-1>>>1,fe=N[se];if(0<f(fe,G))N[se]=G,N[K]=fe,K=se;else break e}}function s(N){return N.length===0?null:N[0]}function c(N){if(N.length===0)return null;var G=N[0],K=N.pop();if(K!==G){N[0]=K;e:for(var se=0,fe=N.length,qe=fe>>>1;se<qe;){var Te=2*(se+1)-1,pe=N[Te],$e=Te+1,gt=N[$e];if(0>f(pe,K))$e<fe&&0>f(gt,pe)?(N[se]=gt,N[$e]=K,se=$e):(N[se]=pe,N[Te]=K,se=Te);else if($e<fe&&0>f(gt,K))N[se]=gt,N[$e]=K,se=$e;else break e}}return G}function f(N,G){var K=N.sortIndex-G.sortIndex;return K!==0?K:N.id-G.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;i.unstable_now=function(){return h.now()}}else{var g=Date,y=g.now();i.unstable_now=function(){return g.now()-y}}var b=[],m=[],v=1,S=null,E=3,k=!1,T=!1,O=!1,D=!1,_=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function X(N){for(var G=s(m);G!==null;){if(G.callback===null)c(m);else if(G.startTime<=N)c(m),G.sortIndex=G.expirationTime,o(b,G);else break;G=s(m)}}function V(N){if(O=!1,X(N),!T)if(s(b)!==null)T=!0,q||(q=!0,je());else{var G=s(m);G!==null&&P(V,G.startTime-N)}}var q=!1,Q=-1,ee=5,te=-1;function me(){return D?!0:!(i.unstable_now()-te<ee)}function de(){if(D=!1,q){var N=i.unstable_now();te=N;var G=!0;try{e:{T=!1,O&&(O=!1,U(Q),Q=-1),k=!0;var K=E;try{t:{for(X(N),S=s(b);S!==null&&!(S.expirationTime>N&&me());){var se=S.callback;if(typeof se=="function"){S.callback=null,E=S.priorityLevel;var fe=se(S.expirationTime<=N);if(N=i.unstable_now(),typeof fe=="function"){S.callback=fe,X(N),G=!0;break t}S===s(b)&&c(b),X(N)}else c(b);S=s(b)}if(S!==null)G=!0;else{var qe=s(m);qe!==null&&P(V,qe.startTime-N),G=!1}}break e}finally{S=null,E=K,k=!1}G=void 0}}finally{G?je():q=!1}}}var je;if(typeof B=="function")je=function(){B(de)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ke=oe.port2;oe.port1.onmessage=de,je=function(){ke.postMessage(null)}}else je=function(){_(de,0)};function P(N,G){Q=_(function(){N(i.unstable_now())},G)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(N){N.callback=null},i.unstable_forceFrameRate=function(N){0>N||125<N||(ee=0<N?Math.floor(1e3/N):5)},i.unstable_getCurrentPriorityLevel=function(){return E},i.unstable_next=function(N){switch(E){case 1:case 2:case 3:var G=3;break;default:G=E}var K=E;E=G;try{return N()}finally{E=K}},i.unstable_requestPaint=function(){D=!0},i.unstable_runWithPriority=function(N,G){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var K=E;E=N;try{return G()}finally{E=K}},i.unstable_scheduleCallback=function(N,G,K){var se=i.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?se+K:se):K=se,N){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=K+fe,N={id:v++,callback:G,priorityLevel:N,startTime:K,expirationTime:fe,sortIndex:-1},K>se?(N.sortIndex=K,o(m,N),s(b)===null&&N===s(m)&&(O?(U(Q),Q=-1):O=!0,P(V,K-se))):(N.sortIndex=fe,o(b,N),T||k||(T=!0,q||(q=!0,je()))),N},i.unstable_shouldYield=me,i.unstable_wrapCallback=function(N){var G=E;return function(){var K=E;E=G;try{return N.apply(this,arguments)}finally{E=K}}}})(Uc)),Uc}var Ah;function wb(){return Ah||(Ah=1,$c.exports=vb()),$c.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rh;function Sb(){if(Rh)return wl;Rh=1;var i=wb(),o=Pg(),s=d0();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(h(e)!==e)throw Error(c(188))}function b(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var r=l.alternate;if(r===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===a)return y(l),e;if(r===n)return y(l),t;r=r.sibling}throw Error(c(188))}if(a.return!==n.return)a=l,n=r;else{for(var p=!1,x=l.child;x;){if(x===a){p=!0,a=l,n=r;break}if(x===n){p=!0,n=l,a=r;break}x=x.sibling}if(!p){for(x=r.child;x;){if(x===a){p=!0,a=r,n=l;break}if(x===n){p=!0,n=r,a=l;break}x=x.sibling}if(!p)throw Error(c(189))}}if(a.alternate!==n)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var v=Object.assign,S=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),_=Symbol.for("react.provider"),U=Symbol.for("react.consumer"),B=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),Q=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),te=Symbol.for("react.activity"),me=Symbol.for("react.memo_cache_sentinel"),de=Symbol.iterator;function je(e){return e===null||typeof e!="object"?null:(e=de&&e[de]||e["@@iterator"],typeof e=="function"?e:null)}var oe=Symbol.for("react.client.reference");function ke(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case D:return"Profiler";case O:return"StrictMode";case V:return"Suspense";case q:return"SuspenseList";case te:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case k:return"Portal";case B:return(e.displayName||"Context")+".Provider";case U:return(e._context.displayName||"Context")+".Consumer";case X:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Q:return t=e.displayName||null,t!==null?t:ke(e.type)||"Memo";case ee:t=e._payload,e=e._init;try{return ke(e(t))}catch{}}return null}var P=Array.isArray,N=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},se=[],fe=-1;function qe(e){return{current:e}}function Te(e){0>fe||(e.current=se[fe],se[fe]=null,fe--)}function pe(e,t){fe++,se[fe]=e.current,e.current=t}var $e=qe(null),gt=qe(null),bt=qe(null),zn=qe(null);function Za(e,t){switch(pe(bt,t),pe(gt,e),pe($e,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Wp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Wp(t),e=Fp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Te($e),pe($e,e)}function ba(){Te($e),Te(gt),Te(bt)}function En(e){e.memoizedState!==null&&pe(zn,e);var t=$e.current,a=Fp(t,e.type);t!==a&&(pe(gt,e),pe($e,a))}function ya(e){gt.current===e&&(Te($e),Te(gt)),zn.current===e&&(Te(zn),hl._currentValue=K)}var Ka=Object.prototype.hasOwnProperty,Ja=i.unstable_scheduleCallback,Pa=i.unstable_cancelCallback,jn=i.unstable_shouldYield,Nl=i.unstable_requestPaint,Le=i.unstable_now,$l=i.unstable_getCurrentPriorityLevel,Wa=i.unstable_ImmediatePriority,wi=i.unstable_UserBlockingPriority,Kt=i.unstable_NormalPriority,yo=i.unstable_LowPriority,Si=i.unstable_IdlePriority,vo=i.log,Ge=i.unstable_setDisableYieldValue,Bt=null,ot=null;function va(e){if(typeof vo=="function"&&Ge(e),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode(Bt,e)}catch{}}var st=Math.clz32?Math.clz32:Nm,Cm=Math.log,Om=Math.LN2;function Nm(e){return e>>>=0,e===0?32:31-(Cm(e)/Om|0)|0}var Ul=256,_l=4194304;function Fa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Bl(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,r=e.suspendedLanes,p=e.pingedLanes;e=e.warmLanes;var x=n&134217727;return x!==0?(n=x&~r,n!==0?l=Fa(n):(p&=x,p!==0?l=Fa(p):a||(a=x&~e,a!==0&&(l=Fa(a))))):(x=n&~r,x!==0?l=Fa(x):p!==0?l=Fa(p):a||(a=n&~e,a!==0&&(l=Fa(a)))),l===0?0:t!==0&&t!==l&&(t&r)===0&&(r=l&-l,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:l}function zi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $m(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ou(){var e=Ul;return Ul<<=1,(Ul&4194048)===0&&(Ul=256),e}function Nu(){var e=_l;return _l<<=1,(_l&62914560)===0&&(_l=4194304),e}function wo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Ei(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Um(e,t,a,n,l,r){var p=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var x=e.entanglements,z=e.expirationTimes,M=e.hiddenUpdates;for(a=p&~a;0<a;){var L=31-st(a),Y=1<<L;x[L]=0,z[L]=-1;var C=M[L];if(C!==null)for(M[L]=null,L=0;L<C.length;L++){var $=C[L];$!==null&&($.lane&=-536870913)}a&=~Y}n!==0&&$u(e,n,0),r!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=r&~(p&~t))}function $u(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-st(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&4194090}function Uu(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-st(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function So(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function zo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function _u(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:gh(e.type))}function _m(e,t){var a=G.p;try{return G.p=e,t()}finally{G.p=a}}var wa=Math.random().toString(36).slice(2),We="__reactFiber$"+wa,tt="__reactProps$"+wa,kn="__reactContainer$"+wa,Eo="__reactEvents$"+wa,Bm="__reactListeners$"+wa,Lm="__reactHandles$"+wa,Bu="__reactResources$"+wa,ji="__reactMarker$"+wa;function jo(e){delete e[We],delete e[tt],delete e[Eo],delete e[Bm],delete e[Lm]}function Tn(e){var t=e[We];if(t)return t;for(var a=e.parentNode;a;){if(t=a[kn]||a[We]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=ah(e);e!==null;){if(a=e[We])return a;e=ah(e)}return t}e=a,a=e.parentNode}return null}function An(e){if(e=e[We]||e[kn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function ki(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function Rn(e){var t=e[Bu];return t||(t=e[Bu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Xe(e){e[ji]=!0}var Lu=new Set,Hu={};function Ia(e,t){Mn(e,t),Mn(e+"Capture",t)}function Mn(e,t){for(Hu[e]=t,e=0;e<t.length;e++)Lu.add(t[e])}var Hm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Yu={},qu={};function Ym(e){return Ka.call(qu,e)?!0:Ka.call(Yu,e)?!1:Hm.test(e)?qu[e]=!0:(Yu[e]=!0,!1)}function Ll(e,t,a){if(Ym(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Hl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Jt(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}var ko,Gu;function Dn(e){if(ko===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);ko=t&&t[1]||"",Gu=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ko+e+Gu}var To=!1;function Ao(e,t){if(!e||To)return"";To=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var Y=function(){throw Error()};if(Object.defineProperty(Y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Y,[])}catch($){var C=$}Reflect.construct(e,[],Y)}else{try{Y.call()}catch($){C=$}e.call(Y.prototype)}}else{try{throw Error()}catch($){C=$}(Y=e())&&typeof Y.catch=="function"&&Y.catch(function(){})}}catch($){if($&&C&&typeof $.stack=="string")return[$.stack,C.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),p=r[0],x=r[1];if(p&&x){var z=p.split(`
`),M=x.split(`
`);for(l=n=0;n<z.length&&!z[n].includes("DetermineComponentFrameRoot");)n++;for(;l<M.length&&!M[l].includes("DetermineComponentFrameRoot");)l++;if(n===z.length||l===M.length)for(n=z.length-1,l=M.length-1;1<=n&&0<=l&&z[n]!==M[l];)l--;for(;1<=n&&0<=l;n--,l--)if(z[n]!==M[l]){if(n!==1||l!==1)do if(n--,l--,0>l||z[n]!==M[l]){var L=`
`+z[n].replace(" at new "," at ");return e.displayName&&L.includes("<anonymous>")&&(L=L.replace("<anonymous>",e.displayName)),L}while(1<=n&&0<=l);break}}}finally{To=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Dn(a):""}function qm(e){switch(e.tag){case 26:case 27:case 5:return Dn(e.type);case 16:return Dn("Lazy");case 13:return Dn("Suspense");case 19:return Dn("SuspenseList");case 0:case 15:return Ao(e.type,!1);case 11:return Ao(e.type.render,!1);case 1:return Ao(e.type,!0);case 31:return Dn("Activity");default:return""}}function Xu(e){try{var t="";do t+=qm(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function yt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Gm(e){var t=Qu(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(p){n=""+p,r.call(this,p)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(p){n=""+p},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Yl(e){e._valueTracker||(e._valueTracker=Gm(e))}function Vu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Qu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function ql(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Xm=/[\n"\\]/g;function vt(e){return e.replace(Xm,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ro(e,t,a,n,l,r,p,x){e.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?e.type=p:e.removeAttribute("type"),t!=null?p==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+yt(t)):e.value!==""+yt(t)&&(e.value=""+yt(t)):p!=="submit"&&p!=="reset"||e.removeAttribute("value"),t!=null?Mo(e,p,yt(t)):a!=null?Mo(e,p,yt(a)):n!=null&&e.removeAttribute("value"),l==null&&r!=null&&(e.defaultChecked=!!r),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.name=""+yt(x):e.removeAttribute("name")}function Zu(e,t,a,n,l,r,p,x){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null))return;a=a!=null?""+yt(a):"",t=t!=null?""+yt(t):a,x||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=x?e.checked:!!n,e.defaultChecked=!!n,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(e.name=p)}function Mo(e,t,a){t==="number"&&ql(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Cn(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+yt(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Ku(e,t,a){if(t!=null&&(t=""+yt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+yt(a):""}function Ju(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(c(92));if(P(n)){if(1<n.length)throw Error(c(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=yt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n)}function On(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Qm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pu(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Qm.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Wu(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&Pu(e,l,n)}else for(var r in t)t.hasOwnProperty(r)&&Pu(e,r,t[r])}function Do(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Zm=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(e){return Zm.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Co=null;function Oo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Nn=null,$n=null;function Fu(e){var t=An(e);if(t&&(e=t.stateNode)){var a=e[tt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ro(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[tt]||null;if(!l)throw Error(c(90));Ro(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Vu(n)}break e;case"textarea":Ku(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Cn(e,!!a.multiple,t,!1)}}}var No=!1;function Iu(e,t,a){if(No)return e(t,a);No=!0;try{var n=e(t);return n}finally{if(No=!1,(Nn!==null||$n!==null)&&(Ar(),Nn&&(t=Nn,e=$n,$n=Nn=null,Fu(t),e)))for(t=0;t<e.length;t++)Fu(e[t])}}function Ti(e,t){var a=e.stateNode;if(a===null)return null;var n=a[tt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var Pt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$o=!1;if(Pt)try{var Ai={};Object.defineProperty(Ai,"passive",{get:function(){$o=!0}}),window.addEventListener("test",Ai,Ai),window.removeEventListener("test",Ai,Ai)}catch{$o=!1}var Sa=null,Uo=null,Xl=null;function ed(){if(Xl)return Xl;var e,t=Uo,a=t.length,n,l="value"in Sa?Sa.value:Sa.textContent,r=l.length;for(e=0;e<a&&t[e]===l[e];e++);var p=a-e;for(n=1;n<=p&&t[a-n]===l[r-n];n++);return Xl=l.slice(e,1<n?1-n:void 0)}function Ql(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vl(){return!0}function td(){return!1}function at(e){function t(a,n,l,r,p){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=r,this.target=p,this.currentTarget=null;for(var x in e)e.hasOwnProperty(x)&&(a=e[x],this[x]=a?a(r):r[x]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Vl:td,this.isPropagationStopped=td,this}return v(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vl)},persist:function(){},isPersistent:Vl}),t}var en={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=at(en),Ri=v({},en,{view:0,detail:0}),Km=at(Ri),_o,Bo,Mi,Kl=v({},Ri,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ho,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mi&&(Mi&&e.type==="mousemove"?(_o=e.screenX-Mi.screenX,Bo=e.screenY-Mi.screenY):Bo=_o=0,Mi=e),_o)},movementY:function(e){return"movementY"in e?e.movementY:Bo}}),ad=at(Kl),Jm=v({},Kl,{dataTransfer:0}),Pm=at(Jm),Wm=v({},Ri,{relatedTarget:0}),Lo=at(Wm),Fm=v({},en,{animationName:0,elapsedTime:0,pseudoElement:0}),Im=at(Fm),ex=v({},en,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tx=at(ex),ax=v({},en,{data:0}),nd=at(ax),nx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ix={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lx[e])?!!t[e]:!1}function Ho(){return rx}var ox=v({},Ri,{key:function(e){if(e.key){var t=nx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ql(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ix[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ho,charCode:function(e){return e.type==="keypress"?Ql(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ql(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sx=at(ox),cx=v({},Kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),id=at(cx),ux=v({},Ri,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ho}),dx=at(ux),fx=v({},en,{propertyName:0,elapsedTime:0,pseudoElement:0}),px=at(fx),hx=v({},Kl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mx=at(hx),xx=v({},en,{newState:0,oldState:0}),gx=at(xx),bx=[9,13,27,32],Yo=Pt&&"CompositionEvent"in window,Di=null;Pt&&"documentMode"in document&&(Di=document.documentMode);var yx=Pt&&"TextEvent"in window&&!Di,ld=Pt&&(!Yo||Di&&8<Di&&11>=Di),rd=" ",od=!1;function sd(e,t){switch(e){case"keyup":return bx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Un=!1;function vx(e,t){switch(e){case"compositionend":return cd(t);case"keypress":return t.which!==32?null:(od=!0,rd);case"textInput":return e=t.data,e===rd&&od?null:e;default:return null}}function wx(e,t){if(Un)return e==="compositionend"||!Yo&&sd(e,t)?(e=ed(),Xl=Uo=Sa=null,Un=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ld&&t.locale!=="ko"?null:t.data;default:return null}}var Sx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ud(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Sx[e.type]:t==="textarea"}function dd(e,t,a,n){Nn?$n?$n.push(n):$n=[n]:Nn=n,t=Nr(t,"onChange"),0<t.length&&(a=new Zl("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Ci=null,Oi=null;function zx(e){Vp(e,0)}function Jl(e){var t=ki(e);if(Vu(t))return e}function fd(e,t){if(e==="change")return t}var pd=!1;if(Pt){var qo;if(Pt){var Go="oninput"in document;if(!Go){var hd=document.createElement("div");hd.setAttribute("oninput","return;"),Go=typeof hd.oninput=="function"}qo=Go}else qo=!1;pd=qo&&(!document.documentMode||9<document.documentMode)}function md(){Ci&&(Ci.detachEvent("onpropertychange",xd),Oi=Ci=null)}function xd(e){if(e.propertyName==="value"&&Jl(Oi)){var t=[];dd(t,Oi,e,Oo(e)),Iu(zx,t)}}function Ex(e,t,a){e==="focusin"?(md(),Ci=t,Oi=a,Ci.attachEvent("onpropertychange",xd)):e==="focusout"&&md()}function jx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Jl(Oi)}function kx(e,t){if(e==="click")return Jl(t)}function Tx(e,t){if(e==="input"||e==="change")return Jl(t)}function Ax(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ct=typeof Object.is=="function"?Object.is:Ax;function Ni(e,t){if(ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!Ka.call(t,l)||!ct(e[l],t[l]))return!1}return!0}function gd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bd(e,t){var a=gd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=gd(a)}}function yd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?yd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function vd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ql(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ql(e.document)}return t}function Xo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Rx=Pt&&"documentMode"in document&&11>=document.documentMode,_n=null,Qo=null,$i=null,Vo=!1;function wd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Vo||_n==null||_n!==ql(n)||(n=_n,"selectionStart"in n&&Xo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),$i&&Ni($i,n)||($i=n,n=Nr(Qo,"onSelect"),0<n.length&&(t=new Zl("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=_n)))}function tn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Bn={animationend:tn("Animation","AnimationEnd"),animationiteration:tn("Animation","AnimationIteration"),animationstart:tn("Animation","AnimationStart"),transitionrun:tn("Transition","TransitionRun"),transitionstart:tn("Transition","TransitionStart"),transitioncancel:tn("Transition","TransitionCancel"),transitionend:tn("Transition","TransitionEnd")},Zo={},Sd={};Pt&&(Sd=document.createElement("div").style,"AnimationEvent"in window||(delete Bn.animationend.animation,delete Bn.animationiteration.animation,delete Bn.animationstart.animation),"TransitionEvent"in window||delete Bn.transitionend.transition);function an(e){if(Zo[e])return Zo[e];if(!Bn[e])return e;var t=Bn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Sd)return Zo[e]=t[a];return e}var zd=an("animationend"),Ed=an("animationiteration"),jd=an("animationstart"),Mx=an("transitionrun"),Dx=an("transitionstart"),Cx=an("transitioncancel"),kd=an("transitionend"),Td=new Map,Ko="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ko.push("scrollEnd");function Dt(e,t){Td.set(e,t),Ia(t,[e])}var Ad=new WeakMap;function wt(e,t){if(typeof e=="object"&&e!==null){var a=Ad.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Xu(t)},Ad.set(e,t),t)}return{value:e,source:t,stack:Xu(t)}}var St=[],Ln=0,Jo=0;function Pl(){for(var e=Ln,t=Jo=Ln=0;t<e;){var a=St[t];St[t++]=null;var n=St[t];St[t++]=null;var l=St[t];St[t++]=null;var r=St[t];if(St[t++]=null,n!==null&&l!==null){var p=n.pending;p===null?l.next=l:(l.next=p.next,p.next=l),n.pending=l}r!==0&&Rd(a,l,r)}}function Wl(e,t,a,n){St[Ln++]=e,St[Ln++]=t,St[Ln++]=a,St[Ln++]=n,Jo|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Po(e,t,a,n){return Wl(e,t,a,n),Fl(e)}function Hn(e,t){return Wl(e,null,null,t),Fl(e)}function Rd(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(l=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,l&&t!==null&&(l=31-st(a),e=r.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),r):null}function Fl(e){if(50<rl)throw rl=0,ac=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Yn={};function Ox(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ut(e,t,a,n){return new Ox(e,t,a,n)}function Wo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wt(e,t){var a=e.alternate;return a===null?(a=ut(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Md(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Il(e,t,a,n,l,r){var p=0;if(n=e,typeof e=="function")Wo(e)&&(p=1);else if(typeof e=="string")p=$g(e,a,$e.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case te:return e=ut(31,a,t,l),e.elementType=te,e.lanes=r,e;case T:return nn(a.children,l,r,t);case O:p=8,l|=24;break;case D:return e=ut(12,a,t,l|2),e.elementType=D,e.lanes=r,e;case V:return e=ut(13,a,t,l),e.elementType=V,e.lanes=r,e;case q:return e=ut(19,a,t,l),e.elementType=q,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case _:case B:p=10;break e;case U:p=9;break e;case X:p=11;break e;case Q:p=14;break e;case ee:p=16,n=null;break e}p=29,a=Error(c(130,e===null?"null":typeof e,"")),n=null}return t=ut(p,a,t,l),t.elementType=e,t.type=n,t.lanes=r,t}function nn(e,t,a,n){return e=ut(7,e,n,t),e.lanes=a,e}function Fo(e,t,a){return e=ut(6,e,null,t),e.lanes=a,e}function Io(e,t,a){return t=ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var qn=[],Gn=0,er=null,tr=0,zt=[],Et=0,ln=null,Ft=1,It="";function rn(e,t){qn[Gn++]=tr,qn[Gn++]=er,er=e,tr=t}function Dd(e,t,a){zt[Et++]=Ft,zt[Et++]=It,zt[Et++]=ln,ln=e;var n=Ft;e=It;var l=32-st(n)-1;n&=~(1<<l),a+=1;var r=32-st(t)+l;if(30<r){var p=l-l%5;r=(n&(1<<p)-1).toString(32),n>>=p,l-=p,Ft=1<<32-st(t)+l|a<<l|n,It=r+e}else Ft=1<<r|a<<l|n,It=e}function es(e){e.return!==null&&(rn(e,1),Dd(e,1,0))}function ts(e){for(;e===er;)er=qn[--Gn],qn[Gn]=null,tr=qn[--Gn],qn[Gn]=null;for(;e===ln;)ln=zt[--Et],zt[Et]=null,It=zt[--Et],zt[Et]=null,Ft=zt[--Et],zt[Et]=null}var et=null,De=null,he=!1,on=null,Lt=!1,as=Error(c(519));function sn(e){var t=Error(c(418,""));throw Bi(wt(t,e)),as}function Cd(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[We]=e,t[tt]=n,a){case"dialog":re("cancel",t),re("close",t);break;case"iframe":case"object":case"embed":re("load",t);break;case"video":case"audio":for(a=0;a<sl.length;a++)re(sl[a],t);break;case"source":re("error",t);break;case"img":case"image":case"link":re("error",t),re("load",t);break;case"details":re("toggle",t);break;case"input":re("invalid",t),Zu(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),Yl(t);break;case"select":re("invalid",t);break;case"textarea":re("invalid",t),Ju(t,n.value,n.defaultValue,n.children),Yl(t)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Pp(t.textContent,a)?(n.popover!=null&&(re("beforetoggle",t),re("toggle",t)),n.onScroll!=null&&re("scroll",t),n.onScrollEnd!=null&&re("scrollend",t),n.onClick!=null&&(t.onclick=$r),t=!0):t=!1,t||sn(e)}function Od(e){for(et=e.return;et;)switch(et.tag){case 5:case 13:Lt=!1;return;case 27:case 3:Lt=!0;return;default:et=et.return}}function Ui(e){if(e!==et)return!1;if(!he)return Od(e),he=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||bc(e.type,e.memoizedProps)),a=!a),a&&De&&sn(e),Od(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){De=Ot(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}De=null}}else t===27?(t=De,Ba(e.type)?(e=Sc,Sc=null,De=e):De=t):De=et?Ot(e.stateNode.nextSibling):null;return!0}function _i(){De=et=null,he=!1}function Nd(){var e=on;return e!==null&&(lt===null?lt=e:lt.push.apply(lt,e),on=null),e}function Bi(e){on===null?on=[e]:on.push(e)}var ns=qe(null),cn=null,ea=null;function za(e,t,a){pe(ns,t._currentValue),t._currentValue=a}function ta(e){e._currentValue=ns.current,Te(ns)}function is(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function ls(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var r=l.dependencies;if(r!==null){var p=l.child;r=r.firstContext;e:for(;r!==null;){var x=r;r=l;for(var z=0;z<t.length;z++)if(x.context===t[z]){r.lanes|=a,x=r.alternate,x!==null&&(x.lanes|=a),is(r.return,a,e),n||(p=null);break e}r=x.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(c(341));p.lanes|=a,r=p.alternate,r!==null&&(r.lanes|=a),is(p,a,e),p=null}else p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===e){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function Li(e,t,a,n){e=null;for(var l=t,r=!1;l!==null;){if(!r){if((l.flags&524288)!==0)r=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(c(387));if(p=p.memoizedProps,p!==null){var x=l.type;ct(l.pendingProps.value,p.value)||(e!==null?e.push(x):e=[x])}}else if(l===zn.current){if(p=l.alternate,p===null)throw Error(c(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(hl):e=[hl])}l=l.return}e!==null&&ls(t,e,a,n),t.flags|=262144}function ar(e){for(e=e.firstContext;e!==null;){if(!ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function un(e){cn=e,ea=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fe(e){return $d(cn,e)}function nr(e,t){return cn===null&&un(e),$d(e,t)}function $d(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ea===null){if(e===null)throw Error(c(308));ea=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ea=ea.next=t;return a}var Nx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},$x=i.unstable_scheduleCallback,Ux=i.unstable_NormalPriority,He={$$typeof:B,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rs(){return{controller:new Nx,data:new Map,refCount:0}}function Hi(e){e.refCount--,e.refCount===0&&$x(Ux,function(){e.controller.abort()})}var Yi=null,os=0,Xn=0,Qn=null;function _x(e,t){if(Yi===null){var a=Yi=[];os=0,Xn=cc(),Qn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return os++,t.then(Ud,Ud),t}function Ud(){if(--os===0&&Yi!==null){Qn!==null&&(Qn.status="fulfilled");var e=Yi;Yi=null,Xn=0,Qn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Bx(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var _d=N.S;N.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&_x(e,t),_d!==null&&_d(e,t)};var dn=qe(null);function ss(){var e=dn.current;return e!==null?e:ze.pooledCache}function ir(e,t){t===null?pe(dn,dn.current):pe(dn,t.pool)}function Bd(){var e=ss();return e===null?null:{parent:He._currentValue,pool:e}}var qi=Error(c(460)),Ld=Error(c(474)),lr=Error(c(542)),cs={then:function(){}};function Hd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function rr(){}function Yd(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(rr,rr),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Gd(e),e;default:if(typeof t.status=="string")t.then(rr,rr);else{if(e=ze,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Gd(e),e}throw Gi=t,qi}}var Gi=null;function qd(){if(Gi===null)throw Error(c(459));var e=Gi;return Gi=null,e}function Gd(e){if(e===qi||e===lr)throw Error(c(483))}var Ea=!1;function us(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ds(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ka(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(xe&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=Fl(e),Rd(e,null,a),t}return Wl(e,n,t,a),Fl(e)}function Xi(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Uu(e,a)}}function fs(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?l=r=p:r=r.next=p,a=a.next}while(a!==null);r===null?l=r=t:r=r.next=t}else l=r=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var ps=!1;function Qi(){if(ps){var e=Qn;if(e!==null)throw e}}function Vi(e,t,a,n){ps=!1;var l=e.updateQueue;Ea=!1;var r=l.firstBaseUpdate,p=l.lastBaseUpdate,x=l.shared.pending;if(x!==null){l.shared.pending=null;var z=x,M=z.next;z.next=null,p===null?r=M:p.next=M,p=z;var L=e.alternate;L!==null&&(L=L.updateQueue,x=L.lastBaseUpdate,x!==p&&(x===null?L.firstBaseUpdate=M:x.next=M,L.lastBaseUpdate=z))}if(r!==null){var Y=l.baseState;p=0,L=M=z=null,x=r;do{var C=x.lane&-536870913,$=C!==x.lane;if($?(ce&C)===C:(n&C)===C){C!==0&&C===Xn&&(ps=!0),L!==null&&(L=L.next={lane:0,tag:x.tag,payload:x.payload,callback:null,next:null});e:{var I=e,W=x;C=t;var ve=a;switch(W.tag){case 1:if(I=W.payload,typeof I=="function"){Y=I.call(ve,Y,C);break e}Y=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=W.payload,C=typeof I=="function"?I.call(ve,Y,C):I,C==null)break e;Y=v({},Y,C);break e;case 2:Ea=!0}}C=x.callback,C!==null&&(e.flags|=64,$&&(e.flags|=8192),$=l.callbacks,$===null?l.callbacks=[C]:$.push(C))}else $={lane:C,tag:x.tag,payload:x.payload,callback:x.callback,next:null},L===null?(M=L=$,z=Y):L=L.next=$,p|=C;if(x=x.next,x===null){if(x=l.shared.pending,x===null)break;$=x,x=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);L===null&&(z=Y),l.baseState=z,l.firstBaseUpdate=M,l.lastBaseUpdate=L,r===null&&(l.shared.lanes=0),Na|=p,e.lanes=p,e.memoizedState=Y}}function Xd(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function Qd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Xd(a[e],t)}var Vn=qe(null),or=qe(0);function Vd(e,t){e=sa,pe(or,e),pe(Vn,t),sa=e|t.baseLanes}function hs(){pe(or,sa),pe(Vn,Vn.current)}function ms(){sa=or.current,Te(Vn),Te(or)}var Ta=0,ae=null,be=null,Ue=null,sr=!1,Zn=!1,fn=!1,cr=0,Zi=0,Kn=null,Lx=0;function Oe(){throw Error(c(321))}function xs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ct(e[a],t[a]))return!1;return!0}function gs(e,t,a,n,l,r){return Ta=r,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,N.H=e===null||e.memoizedState===null?Mf:Df,fn=!1,r=a(n,l),fn=!1,Zn&&(r=Kd(t,a,n,l)),Zd(e),r}function Zd(e){N.H=mr;var t=be!==null&&be.next!==null;if(Ta=0,Ue=be=ae=null,sr=!1,Zi=0,Kn=null,t)throw Error(c(300));e===null||Qe||(e=e.dependencies,e!==null&&ar(e)&&(Qe=!0))}function Kd(e,t,a,n){ae=e;var l=0;do{if(Zn&&(Kn=null),Zi=0,Zn=!1,25<=l)throw Error(c(301));if(l+=1,Ue=be=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}N.H=Vx,r=t(a,n)}while(Zn);return r}function Hx(){var e=N.H,t=e.useState()[0];return t=typeof t.then=="function"?Ki(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(ae.flags|=1024),t}function bs(){var e=cr!==0;return cr=0,e}function ys(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function vs(e){if(sr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}sr=!1}Ta=0,Ue=be=ae=null,Zn=!1,Zi=cr=0,Kn=null}function nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ue===null?ae.memoizedState=Ue=e:Ue=Ue.next=e,Ue}function _e(){if(be===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=Ue===null?ae.memoizedState:Ue.next;if(t!==null)Ue=t,be=e;else{if(e===null)throw ae.alternate===null?Error(c(467)):Error(c(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},Ue===null?ae.memoizedState=Ue=e:Ue=Ue.next=e}return Ue}function ws(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ki(e){var t=Zi;return Zi+=1,Kn===null&&(Kn=[]),e=Yd(Kn,e,t),t=ae,(Ue===null?t.memoizedState:Ue.next)===null&&(t=t.alternate,N.H=t===null||t.memoizedState===null?Mf:Df),e}function ur(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ki(e);if(e.$$typeof===B)return Fe(e)}throw Error(c(438,String(e)))}function Ss(e){var t=null,a=ae.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=ae.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=ws(),ae.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=me;return t.index++,a}function aa(e,t){return typeof t=="function"?t(e):t}function dr(e){var t=_e();return zs(t,be,e)}function zs(e,t,a){var n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=a;var l=e.baseQueue,r=n.pending;if(r!==null){if(l!==null){var p=l.next;l.next=r.next,r.next=p}t.baseQueue=l=r,n.pending=null}if(r=e.baseState,l===null)e.memoizedState=r;else{t=l.next;var x=p=null,z=null,M=t,L=!1;do{var Y=M.lane&-536870913;if(Y!==M.lane?(ce&Y)===Y:(Ta&Y)===Y){var C=M.revertLane;if(C===0)z!==null&&(z=z.next={lane:0,revertLane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),Y===Xn&&(L=!0);else if((Ta&C)===C){M=M.next,C===Xn&&(L=!0);continue}else Y={lane:0,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},z===null?(x=z=Y,p=r):z=z.next=Y,ae.lanes|=C,Na|=C;Y=M.action,fn&&a(r,Y),r=M.hasEagerState?M.eagerState:a(r,Y)}else C={lane:Y,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},z===null?(x=z=C,p=r):z=z.next=C,ae.lanes|=Y,Na|=Y;M=M.next}while(M!==null&&M!==t);if(z===null?p=r:z.next=x,!ct(r,e.memoizedState)&&(Qe=!0,L&&(a=Qn,a!==null)))throw a;e.memoizedState=r,e.baseState=p,e.baseQueue=z,n.lastRenderedState=r}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Es(e){var t=_e(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,r=t.memoizedState;if(l!==null){a.pending=null;var p=l=l.next;do r=e(r,p.action),p=p.next;while(p!==l);ct(r,t.memoizedState)||(Qe=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function Jd(e,t,a){var n=ae,l=_e(),r=he;if(r){if(a===void 0)throw Error(c(407));a=a()}else a=t();var p=!ct((be||l).memoizedState,a);p&&(l.memoizedState=a,Qe=!0),l=l.queue;var x=Fd.bind(null,n,l,e);if(Ji(2048,8,x,[e]),l.getSnapshot!==t||p||Ue!==null&&Ue.memoizedState.tag&1){if(n.flags|=2048,Jn(9,fr(),Wd.bind(null,n,l,a,t),null),ze===null)throw Error(c(349));r||(Ta&124)!==0||Pd(n,t,a)}return a}function Pd(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ae.updateQueue,t===null?(t=ws(),ae.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Wd(e,t,a,n){t.value=a,t.getSnapshot=n,Id(t)&&ef(e)}function Fd(e,t,a){return a(function(){Id(t)&&ef(e)})}function Id(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ct(e,a)}catch{return!0}}function ef(e){var t=Hn(e,2);t!==null&&mt(t,e,2)}function js(e){var t=nt();if(typeof e=="function"){var a=e;if(e=a(),fn){va(!0);try{a()}finally{va(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:e},t}function tf(e,t,a,n){return e.baseState=a,zs(e,be,typeof n=="function"?n:aa)}function Yx(e,t,a,n,l){if(hr(e))throw Error(c(485));if(e=t.action,e!==null){var r={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){r.listeners.push(p)}};N.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,af(t,r)):(r.next=a.next,t.pending=a.next=r)}}function af(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var r=N.T,p={};N.T=p;try{var x=a(l,n),z=N.S;z!==null&&z(p,x),nf(e,t,x)}catch(M){ks(e,t,M)}finally{N.T=r}}else try{r=a(l,n),nf(e,t,r)}catch(M){ks(e,t,M)}}function nf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){lf(e,t,n)},function(n){return ks(e,t,n)}):lf(e,t,a)}function lf(e,t,a){t.status="fulfilled",t.value=a,rf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,af(e,a)))}function ks(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,rf(t),t=t.next;while(t!==n)}e.action=null}function rf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function of(e,t){return t}function sf(e,t){if(he){var a=ze.formState;if(a!==null){e:{var n=ae;if(he){if(De){t:{for(var l=De,r=Lt;l.nodeType!==8;){if(!r){l=null;break t}if(l=Ot(l.nextSibling),l===null){l=null;break t}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){De=Ot(l.nextSibling),n=l.data==="F!";break e}}sn(n)}n=!1}n&&(t=a[0])}}return a=nt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:of,lastRenderedState:t},a.queue=n,a=Tf.bind(null,ae,n),n.dispatch=a,n=js(!1),r=Ds.bind(null,ae,!1,n.queue),n=nt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=Yx.bind(null,ae,l,r,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function cf(e){var t=_e();return uf(t,be,e)}function uf(e,t,a){if(t=zs(e,t,of)[0],e=dr(aa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Ki(t)}catch(p){throw p===qi?lr:p}else n=t;t=_e();var l=t.queue,r=l.dispatch;return a!==t.memoizedState&&(ae.flags|=2048,Jn(9,fr(),qx.bind(null,l,a),null)),[n,r,e]}function qx(e,t){e.action=t}function df(e){var t=_e(),a=be;if(a!==null)return uf(t,a,e);_e(),t=t.memoizedState,a=_e();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Jn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=ae.updateQueue,t===null&&(t=ws(),ae.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function fr(){return{destroy:void 0,resource:void 0}}function ff(){return _e().memoizedState}function pr(e,t,a,n){var l=nt();n=n===void 0?null:n,ae.flags|=e,l.memoizedState=Jn(1|t,fr(),a,n)}function Ji(e,t,a,n){var l=_e();n=n===void 0?null:n;var r=l.memoizedState.inst;be!==null&&n!==null&&xs(n,be.memoizedState.deps)?l.memoizedState=Jn(t,r,a,n):(ae.flags|=e,l.memoizedState=Jn(1|t,r,a,n))}function pf(e,t){pr(8390656,8,e,t)}function hf(e,t){Ji(2048,8,e,t)}function mf(e,t){return Ji(4,2,e,t)}function xf(e,t){return Ji(4,4,e,t)}function gf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bf(e,t,a){a=a!=null?a.concat([e]):null,Ji(4,4,gf.bind(null,t,e),a)}function Ts(){}function yf(e,t){var a=_e();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&xs(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function vf(e,t){var a=_e();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&xs(t,n[1]))return n[0];if(n=e(),fn){va(!0);try{e()}finally{va(!1)}}return a.memoizedState=[n,t],n}function As(e,t,a){return a===void 0||(Ta&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=zp(),ae.lanes|=e,Na|=e,a)}function wf(e,t,a,n){return ct(a,t)?a:Vn.current!==null?(e=As(e,a,n),ct(e,t)||(Qe=!0),e):(Ta&42)===0?(Qe=!0,e.memoizedState=a):(e=zp(),ae.lanes|=e,Na|=e,t)}function Sf(e,t,a,n,l){var r=G.p;G.p=r!==0&&8>r?r:8;var p=N.T,x={};N.T=x,Ds(e,!1,t,a);try{var z=l(),M=N.S;if(M!==null&&M(x,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var L=Bx(z,n);Pi(e,t,L,ht(e))}else Pi(e,t,n,ht(e))}catch(Y){Pi(e,t,{then:function(){},status:"rejected",reason:Y},ht())}finally{G.p=r,N.T=p}}function Gx(){}function Rs(e,t,a,n){if(e.tag!==5)throw Error(c(476));var l=zf(e).queue;Sf(e,l,t,K,a===null?Gx:function(){return Ef(e),a(n)})}function zf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:K},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ef(e){var t=zf(e).next.queue;Pi(e,t,{},ht())}function Ms(){return Fe(hl)}function jf(){return _e().memoizedState}function kf(){return _e().memoizedState}function Xx(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=ht();e=ja(a);var n=ka(t,e,a);n!==null&&(mt(n,t,a),Xi(n,t,a)),t={cache:rs()},e.payload=t;return}t=t.return}}function Qx(e,t,a){var n=ht();a={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},hr(e)?Af(t,a):(a=Po(e,t,a,n),a!==null&&(mt(a,e,n),Rf(a,t,n)))}function Tf(e,t,a){var n=ht();Pi(e,t,a,n)}function Pi(e,t,a,n){var l={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(hr(e))Af(t,l);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var p=t.lastRenderedState,x=r(p,a);if(l.hasEagerState=!0,l.eagerState=x,ct(x,p))return Wl(e,t,l,0),ze===null&&Pl(),!1}catch{}finally{}if(a=Po(e,t,l,n),a!==null)return mt(a,e,n),Rf(a,t,n),!0}return!1}function Ds(e,t,a,n){if(n={lane:2,revertLane:cc(),action:n,hasEagerState:!1,eagerState:null,next:null},hr(e)){if(t)throw Error(c(479))}else t=Po(e,a,n,2),t!==null&&mt(t,e,2)}function hr(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function Af(e,t){Zn=sr=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Rf(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Uu(e,a)}}var mr={readContext:Fe,use:ur,useCallback:Oe,useContext:Oe,useEffect:Oe,useImperativeHandle:Oe,useLayoutEffect:Oe,useInsertionEffect:Oe,useMemo:Oe,useReducer:Oe,useRef:Oe,useState:Oe,useDebugValue:Oe,useDeferredValue:Oe,useTransition:Oe,useSyncExternalStore:Oe,useId:Oe,useHostTransitionStatus:Oe,useFormState:Oe,useActionState:Oe,useOptimistic:Oe,useMemoCache:Oe,useCacheRefresh:Oe},Mf={readContext:Fe,use:ur,useCallback:function(e,t){return nt().memoizedState=[e,t===void 0?null:t],e},useContext:Fe,useEffect:pf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,pr(4194308,4,gf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return pr(4194308,4,e,t)},useInsertionEffect:function(e,t){pr(4,2,e,t)},useMemo:function(e,t){var a=nt();t=t===void 0?null:t;var n=e();if(fn){va(!0);try{e()}finally{va(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=nt();if(a!==void 0){var l=a(t);if(fn){va(!0);try{a(t)}finally{va(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=Qx.bind(null,ae,e),[n.memoizedState,e]},useRef:function(e){var t=nt();return e={current:e},t.memoizedState=e},useState:function(e){e=js(e);var t=e.queue,a=Tf.bind(null,ae,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Ts,useDeferredValue:function(e,t){var a=nt();return As(a,e,t)},useTransition:function(){var e=js(!1);return e=Sf.bind(null,ae,e.queue,!0,!1),nt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=ae,l=nt();if(he){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),ze===null)throw Error(c(349));(ce&124)!==0||Pd(n,t,a)}l.memoizedState=a;var r={value:a,getSnapshot:t};return l.queue=r,pf(Fd.bind(null,n,r,e),[e]),n.flags|=2048,Jn(9,fr(),Wd.bind(null,n,r,a,t),null),a},useId:function(){var e=nt(),t=ze.identifierPrefix;if(he){var a=It,n=Ft;a=(n&~(1<<32-st(n)-1)).toString(32)+a,t="«"+t+"R"+a,a=cr++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=Lx++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Ms,useFormState:sf,useActionState:sf,useOptimistic:function(e){var t=nt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ds.bind(null,ae,!0,a),a.dispatch=t,[e,t]},useMemoCache:Ss,useCacheRefresh:function(){return nt().memoizedState=Xx.bind(null,ae)}},Df={readContext:Fe,use:ur,useCallback:yf,useContext:Fe,useEffect:hf,useImperativeHandle:bf,useInsertionEffect:mf,useLayoutEffect:xf,useMemo:vf,useReducer:dr,useRef:ff,useState:function(){return dr(aa)},useDebugValue:Ts,useDeferredValue:function(e,t){var a=_e();return wf(a,be.memoizedState,e,t)},useTransition:function(){var e=dr(aa)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:Ki(e),t]},useSyncExternalStore:Jd,useId:jf,useHostTransitionStatus:Ms,useFormState:cf,useActionState:cf,useOptimistic:function(e,t){var a=_e();return tf(a,be,e,t)},useMemoCache:Ss,useCacheRefresh:kf},Vx={readContext:Fe,use:ur,useCallback:yf,useContext:Fe,useEffect:hf,useImperativeHandle:bf,useInsertionEffect:mf,useLayoutEffect:xf,useMemo:vf,useReducer:Es,useRef:ff,useState:function(){return Es(aa)},useDebugValue:Ts,useDeferredValue:function(e,t){var a=_e();return be===null?As(a,e,t):wf(a,be.memoizedState,e,t)},useTransition:function(){var e=Es(aa)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:Ki(e),t]},useSyncExternalStore:Jd,useId:jf,useHostTransitionStatus:Ms,useFormState:df,useActionState:df,useOptimistic:function(e,t){var a=_e();return be!==null?tf(a,be,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ss,useCacheRefresh:kf},Pn=null,Wi=0;function xr(e){var t=Wi;return Wi+=1,Pn===null&&(Pn=[]),Yd(Pn,e,t)}function Fi(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function gr(e,t){throw t.$$typeof===S?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Cf(e){var t=e._init;return t(e._payload)}function Of(e){function t(A,j){if(e){var R=A.deletions;R===null?(A.deletions=[j],A.flags|=16):R.push(j)}}function a(A,j){if(!e)return null;for(;j!==null;)t(A,j),j=j.sibling;return null}function n(A){for(var j=new Map;A!==null;)A.key!==null?j.set(A.key,A):j.set(A.index,A),A=A.sibling;return j}function l(A,j){return A=Wt(A,j),A.index=0,A.sibling=null,A}function r(A,j,R){return A.index=R,e?(R=A.alternate,R!==null?(R=R.index,R<j?(A.flags|=67108866,j):R):(A.flags|=67108866,j)):(A.flags|=1048576,j)}function p(A){return e&&A.alternate===null&&(A.flags|=67108866),A}function x(A,j,R,H){return j===null||j.tag!==6?(j=Fo(R,A.mode,H),j.return=A,j):(j=l(j,R),j.return=A,j)}function z(A,j,R,H){var Z=R.type;return Z===T?L(A,j,R.props.children,H,R.key):j!==null&&(j.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ee&&Cf(Z)===j.type)?(j=l(j,R.props),Fi(j,R),j.return=A,j):(j=Il(R.type,R.key,R.props,null,A.mode,H),Fi(j,R),j.return=A,j)}function M(A,j,R,H){return j===null||j.tag!==4||j.stateNode.containerInfo!==R.containerInfo||j.stateNode.implementation!==R.implementation?(j=Io(R,A.mode,H),j.return=A,j):(j=l(j,R.children||[]),j.return=A,j)}function L(A,j,R,H,Z){return j===null||j.tag!==7?(j=nn(R,A.mode,H,Z),j.return=A,j):(j=l(j,R),j.return=A,j)}function Y(A,j,R){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Fo(""+j,A.mode,R),j.return=A,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case E:return R=Il(j.type,j.key,j.props,null,A.mode,R),Fi(R,j),R.return=A,R;case k:return j=Io(j,A.mode,R),j.return=A,j;case ee:var H=j._init;return j=H(j._payload),Y(A,j,R)}if(P(j)||je(j))return j=nn(j,A.mode,R,null),j.return=A,j;if(typeof j.then=="function")return Y(A,xr(j),R);if(j.$$typeof===B)return Y(A,nr(A,j),R);gr(A,j)}return null}function C(A,j,R,H){var Z=j!==null?j.key:null;if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return Z!==null?null:x(A,j,""+R,H);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case E:return R.key===Z?z(A,j,R,H):null;case k:return R.key===Z?M(A,j,R,H):null;case ee:return Z=R._init,R=Z(R._payload),C(A,j,R,H)}if(P(R)||je(R))return Z!==null?null:L(A,j,R,H,null);if(typeof R.then=="function")return C(A,j,xr(R),H);if(R.$$typeof===B)return C(A,j,nr(A,R),H);gr(A,R)}return null}function $(A,j,R,H,Z){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return A=A.get(R)||null,x(j,A,""+H,Z);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case E:return A=A.get(H.key===null?R:H.key)||null,z(j,A,H,Z);case k:return A=A.get(H.key===null?R:H.key)||null,M(j,A,H,Z);case ee:var ie=H._init;return H=ie(H._payload),$(A,j,R,H,Z)}if(P(H)||je(H))return A=A.get(R)||null,L(j,A,H,Z,null);if(typeof H.then=="function")return $(A,j,R,xr(H),Z);if(H.$$typeof===B)return $(A,j,R,nr(j,H),Z);gr(j,H)}return null}function I(A,j,R,H){for(var Z=null,ie=null,J=j,F=j=0,Ze=null;J!==null&&F<R.length;F++){J.index>F?(Ze=J,J=null):Ze=J.sibling;var ue=C(A,J,R[F],H);if(ue===null){J===null&&(J=Ze);break}e&&J&&ue.alternate===null&&t(A,J),j=r(ue,j,F),ie===null?Z=ue:ie.sibling=ue,ie=ue,J=Ze}if(F===R.length)return a(A,J),he&&rn(A,F),Z;if(J===null){for(;F<R.length;F++)J=Y(A,R[F],H),J!==null&&(j=r(J,j,F),ie===null?Z=J:ie.sibling=J,ie=J);return he&&rn(A,F),Z}for(J=n(J);F<R.length;F++)Ze=$(J,A,F,R[F],H),Ze!==null&&(e&&Ze.alternate!==null&&J.delete(Ze.key===null?F:Ze.key),j=r(Ze,j,F),ie===null?Z=Ze:ie.sibling=Ze,ie=Ze);return e&&J.forEach(function(Ga){return t(A,Ga)}),he&&rn(A,F),Z}function W(A,j,R,H){if(R==null)throw Error(c(151));for(var Z=null,ie=null,J=j,F=j=0,Ze=null,ue=R.next();J!==null&&!ue.done;F++,ue=R.next()){J.index>F?(Ze=J,J=null):Ze=J.sibling;var Ga=C(A,J,ue.value,H);if(Ga===null){J===null&&(J=Ze);break}e&&J&&Ga.alternate===null&&t(A,J),j=r(Ga,j,F),ie===null?Z=Ga:ie.sibling=Ga,ie=Ga,J=Ze}if(ue.done)return a(A,J),he&&rn(A,F),Z;if(J===null){for(;!ue.done;F++,ue=R.next())ue=Y(A,ue.value,H),ue!==null&&(j=r(ue,j,F),ie===null?Z=ue:ie.sibling=ue,ie=ue);return he&&rn(A,F),Z}for(J=n(J);!ue.done;F++,ue=R.next())ue=$(J,A,F,ue.value,H),ue!==null&&(e&&ue.alternate!==null&&J.delete(ue.key===null?F:ue.key),j=r(ue,j,F),ie===null?Z=ue:ie.sibling=ue,ie=ue);return e&&J.forEach(function(Zg){return t(A,Zg)}),he&&rn(A,F),Z}function ve(A,j,R,H){if(typeof R=="object"&&R!==null&&R.type===T&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case E:e:{for(var Z=R.key;j!==null;){if(j.key===Z){if(Z=R.type,Z===T){if(j.tag===7){a(A,j.sibling),H=l(j,R.props.children),H.return=A,A=H;break e}}else if(j.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ee&&Cf(Z)===j.type){a(A,j.sibling),H=l(j,R.props),Fi(H,R),H.return=A,A=H;break e}a(A,j);break}else t(A,j);j=j.sibling}R.type===T?(H=nn(R.props.children,A.mode,H,R.key),H.return=A,A=H):(H=Il(R.type,R.key,R.props,null,A.mode,H),Fi(H,R),H.return=A,A=H)}return p(A);case k:e:{for(Z=R.key;j!==null;){if(j.key===Z)if(j.tag===4&&j.stateNode.containerInfo===R.containerInfo&&j.stateNode.implementation===R.implementation){a(A,j.sibling),H=l(j,R.children||[]),H.return=A,A=H;break e}else{a(A,j);break}else t(A,j);j=j.sibling}H=Io(R,A.mode,H),H.return=A,A=H}return p(A);case ee:return Z=R._init,R=Z(R._payload),ve(A,j,R,H)}if(P(R))return I(A,j,R,H);if(je(R)){if(Z=je(R),typeof Z!="function")throw Error(c(150));return R=Z.call(R),W(A,j,R,H)}if(typeof R.then=="function")return ve(A,j,xr(R),H);if(R.$$typeof===B)return ve(A,j,nr(A,R),H);gr(A,R)}return typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint"?(R=""+R,j!==null&&j.tag===6?(a(A,j.sibling),H=l(j,R),H.return=A,A=H):(a(A,j),H=Fo(R,A.mode,H),H.return=A,A=H),p(A)):a(A,j)}return function(A,j,R,H){try{Wi=0;var Z=ve(A,j,R,H);return Pn=null,Z}catch(J){if(J===qi||J===lr)throw J;var ie=ut(29,J,null,A.mode);return ie.lanes=H,ie.return=A,ie}finally{}}}var Wn=Of(!0),Nf=Of(!1),jt=qe(null),Ht=null;function Aa(e){var t=e.alternate;pe(Ye,Ye.current&1),pe(jt,e),Ht===null&&(t===null||Vn.current!==null||t.memoizedState!==null)&&(Ht=e)}function $f(e){if(e.tag===22){if(pe(Ye,Ye.current),pe(jt,e),Ht===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Ht=e)}}else Ra()}function Ra(){pe(Ye,Ye.current),pe(jt,jt.current)}function na(e){Te(jt),Ht===e&&(Ht=null),Te(Ye)}var Ye=qe(0);function br(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||wc(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Cs(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:v({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Os={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=ht(),l=ja(n);l.payload=t,a!=null&&(l.callback=a),t=ka(e,l,n),t!==null&&(mt(t,e,n),Xi(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=ht(),l=ja(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=ka(e,l,n),t!==null&&(mt(t,e,n),Xi(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=ht(),n=ja(a);n.tag=2,t!=null&&(n.callback=t),t=ka(e,n,a),t!==null&&(mt(t,e,a),Xi(t,e,a))}};function Uf(e,t,a,n,l,r,p){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,p):t.prototype&&t.prototype.isPureReactComponent?!Ni(a,n)||!Ni(l,r):!0}function _f(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Os.enqueueReplaceState(t,t.state,null)}function pn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=v({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}var yr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}};function Bf(e){yr(e)}function Lf(e){}function Hf(e){yr(e)}function vr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Yf(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Ns(e,t,a){return a=ja(a),a.tag=3,a.payload={element:null},a.callback=function(){vr(e,t)},a}function qf(e){return e=ja(e),e.tag=3,e}function Gf(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var r=n.value;e.payload=function(){return l(r)},e.callback=function(){Yf(t,a,n)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(e.callback=function(){Yf(t,a,n),typeof l!="function"&&($a===null?$a=new Set([this]):$a.add(this));var x=n.stack;this.componentDidCatch(n.value,{componentStack:x!==null?x:""})})}function Zx(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Li(t,a,l,!0),a=jt.current,a!==null){switch(a.tag){case 13:return Ht===null?ic():a.alternate===null&&Ce===0&&(Ce=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===cs?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),rc(e,n,l)),!1;case 22:return a.flags|=65536,n===cs?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),rc(e,n,l)),!1}throw Error(c(435,a.tag))}return rc(e,n,l),ic(),!1}if(he)return t=jt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==as&&(e=Error(c(422),{cause:n}),Bi(wt(e,a)))):(n!==as&&(t=Error(c(423),{cause:n}),Bi(wt(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=wt(n,a),l=Ns(e.stateNode,n,l),fs(e,l),Ce!==4&&(Ce=2)),!1;var r=Error(c(520),{cause:n});if(r=wt(r,a),ll===null?ll=[r]:ll.push(r),Ce!==4&&(Ce=2),t===null)return!0;n=wt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=Ns(a.stateNode,n,e),fs(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&($a===null||!$a.has(r))))return a.flags|=65536,l&=-l,a.lanes|=l,l=qf(l),Gf(l,e,a,n),fs(a,l),!1}a=a.return}while(a!==null);return!1}var Xf=Error(c(461)),Qe=!1;function Ke(e,t,a,n){t.child=e===null?Nf(t,null,a,n):Wn(t,e.child,a,n)}function Qf(e,t,a,n,l){a=a.render;var r=t.ref;if("ref"in n){var p={};for(var x in n)x!=="ref"&&(p[x]=n[x])}else p=n;return un(t),n=gs(e,t,a,p,r,l),x=bs(),e!==null&&!Qe?(ys(e,t,l),ia(e,t,l)):(he&&x&&es(t),t.flags|=1,Ke(e,t,n,l),t.child)}function Vf(e,t,a,n,l){if(e===null){var r=a.type;return typeof r=="function"&&!Wo(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Zf(e,t,r,n,l)):(e=Il(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!qs(e,l)){var p=r.memoizedProps;if(a=a.compare,a=a!==null?a:Ni,a(p,n)&&e.ref===t.ref)return ia(e,t,l)}return t.flags|=1,e=Wt(r,n),e.ref=t.ref,e.return=t,t.child=e}function Zf(e,t,a,n,l){if(e!==null){var r=e.memoizedProps;if(Ni(r,n)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=n=r,qs(e,l))(e.flags&131072)!==0&&(Qe=!0);else return t.lanes=e.lanes,ia(e,t,l)}return $s(e,t,a,n,l)}function Kf(e,t,a){var n=t.pendingProps,l=n.children,r=e!==null?e.memoizedState:null;if(n.mode==="hidden"){if((t.flags&128)!==0){if(n=r!==null?r.baseLanes|a:a,e!==null){for(l=t.child=e.child,r=0;l!==null;)r=r|l.lanes|l.childLanes,l=l.sibling;t.childLanes=r&~n}else t.childLanes=0,t.child=null;return Jf(e,t,n,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ir(t,r!==null?r.cachePool:null),r!==null?Vd(t,r):hs(),$f(t);else return t.lanes=t.childLanes=536870912,Jf(e,t,r!==null?r.baseLanes|a:a,a)}else r!==null?(ir(t,r.cachePool),Vd(t,r),Ra(),t.memoizedState=null):(e!==null&&ir(t,null),hs(),Ra());return Ke(e,t,l,a),t.child}function Jf(e,t,a,n){var l=ss();return l=l===null?null:{parent:He._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&ir(t,null),hs(),$f(t),e!==null&&Li(e,t,n,!0),null}function wr(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function $s(e,t,a,n,l){return un(t),a=gs(e,t,a,n,void 0,l),n=bs(),e!==null&&!Qe?(ys(e,t,l),ia(e,t,l)):(he&&n&&es(t),t.flags|=1,Ke(e,t,a,l),t.child)}function Pf(e,t,a,n,l,r){return un(t),t.updateQueue=null,a=Kd(t,n,a,l),Zd(e),n=bs(),e!==null&&!Qe?(ys(e,t,r),ia(e,t,r)):(he&&n&&es(t),t.flags|=1,Ke(e,t,a,r),t.child)}function Wf(e,t,a,n,l){if(un(t),t.stateNode===null){var r=Yn,p=a.contextType;typeof p=="object"&&p!==null&&(r=Fe(p)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Os,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},us(t),p=a.contextType,r.context=typeof p=="object"&&p!==null?Fe(p):Yn,r.state=t.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&(Cs(t,a,p,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(p=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),p!==r.state&&Os.enqueueReplaceState(r,r.state,null),Vi(t,n,r,l),Qi(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var x=t.memoizedProps,z=pn(a,x);r.props=z;var M=r.context,L=a.contextType;p=Yn,typeof L=="object"&&L!==null&&(p=Fe(L));var Y=a.getDerivedStateFromProps;L=typeof Y=="function"||typeof r.getSnapshotBeforeUpdate=="function",x=t.pendingProps!==x,L||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(x||M!==p)&&_f(t,r,n,p),Ea=!1;var C=t.memoizedState;r.state=C,Vi(t,n,r,l),Qi(),M=t.memoizedState,x||C!==M||Ea?(typeof Y=="function"&&(Cs(t,a,Y,n),M=t.memoizedState),(z=Ea||Uf(t,a,z,n,C,M,p))?(L||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=M),r.props=n,r.state=M,r.context=p,n=z):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,ds(e,t),p=t.memoizedProps,L=pn(a,p),r.props=L,Y=t.pendingProps,C=r.context,M=a.contextType,z=Yn,typeof M=="object"&&M!==null&&(z=Fe(M)),x=a.getDerivedStateFromProps,(M=typeof x=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(p!==Y||C!==z)&&_f(t,r,n,z),Ea=!1,C=t.memoizedState,r.state=C,Vi(t,n,r,l),Qi();var $=t.memoizedState;p!==Y||C!==$||Ea||e!==null&&e.dependencies!==null&&ar(e.dependencies)?(typeof x=="function"&&(Cs(t,a,x,n),$=t.memoizedState),(L=Ea||Uf(t,a,L,n,C,$,z)||e!==null&&e.dependencies!==null&&ar(e.dependencies))?(M||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,$,z),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,$,z)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=$),r.props=n,r.state=$,r.context=z,n=L):(typeof r.componentDidUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,wr(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=Wn(t,e.child,null,l),t.child=Wn(t,null,a,l)):Ke(e,t,a,l),t.memoizedState=r.state,e=t.child):e=ia(e,t,l),e}function Ff(e,t,a,n){return _i(),t.flags|=256,Ke(e,t,a,n),t.child}var Us={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _s(e){return{baseLanes:e,cachePool:Bd()}}function Bs(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=kt),e}function If(e,t,a){var n=t.pendingProps,l=!1,r=(t.flags&128)!==0,p;if((p=r)||(p=e!==null&&e.memoizedState===null?!1:(Ye.current&2)!==0),p&&(l=!0,t.flags&=-129),p=(t.flags&32)!==0,t.flags&=-33,e===null){if(he){if(l?Aa(t):Ra(),he){var x=De,z;if(z=x){e:{for(z=x,x=Lt;z.nodeType!==8;){if(!x){x=null;break e}if(z=Ot(z.nextSibling),z===null){x=null;break e}}x=z}x!==null?(t.memoizedState={dehydrated:x,treeContext:ln!==null?{id:Ft,overflow:It}:null,retryLane:536870912,hydrationErrors:null},z=ut(18,null,null,0),z.stateNode=x,z.return=t,t.child=z,et=t,De=null,z=!0):z=!1}z||sn(t)}if(x=t.memoizedState,x!==null&&(x=x.dehydrated,x!==null))return wc(x)?t.lanes=32:t.lanes=536870912,null;na(t)}return x=n.children,n=n.fallback,l?(Ra(),l=t.mode,x=Sr({mode:"hidden",children:x},l),n=nn(n,l,a,null),x.return=t,n.return=t,x.sibling=n,t.child=x,l=t.child,l.memoizedState=_s(a),l.childLanes=Bs(e,p,a),t.memoizedState=Us,n):(Aa(t),Ls(t,x))}if(z=e.memoizedState,z!==null&&(x=z.dehydrated,x!==null)){if(r)t.flags&256?(Aa(t),t.flags&=-257,t=Hs(e,t,a)):t.memoizedState!==null?(Ra(),t.child=e.child,t.flags|=128,t=null):(Ra(),l=n.fallback,x=t.mode,n=Sr({mode:"visible",children:n.children},x),l=nn(l,x,a,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,Wn(t,e.child,null,a),n=t.child,n.memoizedState=_s(a),n.childLanes=Bs(e,p,a),t.memoizedState=Us,t=l);else if(Aa(t),wc(x)){if(p=x.nextSibling&&x.nextSibling.dataset,p)var M=p.dgst;p=M,n=Error(c(419)),n.stack="",n.digest=p,Bi({value:n,source:null,stack:null}),t=Hs(e,t,a)}else if(Qe||Li(e,t,a,!1),p=(a&e.childLanes)!==0,Qe||p){if(p=ze,p!==null&&(n=a&-a,n=(n&42)!==0?1:So(n),n=(n&(p.suspendedLanes|a))!==0?0:n,n!==0&&n!==z.retryLane))throw z.retryLane=n,Hn(e,n),mt(p,e,n),Xf;x.data==="$?"||ic(),t=Hs(e,t,a)}else x.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=z.treeContext,De=Ot(x.nextSibling),et=t,he=!0,on=null,Lt=!1,e!==null&&(zt[Et++]=Ft,zt[Et++]=It,zt[Et++]=ln,Ft=e.id,It=e.overflow,ln=t),t=Ls(t,n.children),t.flags|=4096);return t}return l?(Ra(),l=n.fallback,x=t.mode,z=e.child,M=z.sibling,n=Wt(z,{mode:"hidden",children:n.children}),n.subtreeFlags=z.subtreeFlags&65011712,M!==null?l=Wt(M,l):(l=nn(l,x,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,x=e.child.memoizedState,x===null?x=_s(a):(z=x.cachePool,z!==null?(M=He._currentValue,z=z.parent!==M?{parent:M,pool:M}:z):z=Bd(),x={baseLanes:x.baseLanes|a,cachePool:z}),l.memoizedState=x,l.childLanes=Bs(e,p,a),t.memoizedState=Us,n):(Aa(t),a=e.child,e=a.sibling,a=Wt(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(p=t.deletions,p===null?(t.deletions=[e],t.flags|=16):p.push(e)),t.child=a,t.memoizedState=null,a)}function Ls(e,t){return t=Sr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Sr(e,t){return e=ut(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Hs(e,t,a){return Wn(t,e.child,null,a),e=Ls(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ep(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),is(e.return,t,a)}function Ys(e,t,a,n,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=l)}function tp(e,t,a){var n=t.pendingProps,l=n.revealOrder,r=n.tail;if(Ke(e,t,n.children,a),n=Ye.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ep(e,a,t);else if(e.tag===19)ep(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}switch(pe(Ye,n),l){case"forwards":for(a=t.child,l=null;a!==null;)e=a.alternate,e!==null&&br(e)===null&&(l=a),a=a.sibling;a=l,a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Ys(t,!1,l,a,r);break;case"backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&br(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Ys(t,!0,a,null,r);break;case"together":Ys(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ia(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Na|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Li(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=Wt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Wt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function qs(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ar(e)))}function Kx(e,t,a){switch(t.tag){case 3:Za(t,t.stateNode.containerInfo),za(t,He,e.memoizedState.cache),_i();break;case 27:case 5:En(t);break;case 4:Za(t,t.stateNode.containerInfo);break;case 10:za(t,t.type,t.memoizedProps.value);break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Aa(t),t.flags|=128,null):(a&t.child.childLanes)!==0?If(e,t,a):(Aa(t),e=ia(e,t,a),e!==null?e.sibling:null);Aa(t);break;case 19:var l=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Li(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return tp(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),pe(Ye,Ye.current),n)break;return null;case 22:case 23:return t.lanes=0,Kf(e,t,a);case 24:za(t,He,e.memoizedState.cache)}return ia(e,t,a)}function ap(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Qe=!0;else{if(!qs(e,a)&&(t.flags&128)===0)return Qe=!1,Kx(e,t,a);Qe=(e.flags&131072)!==0}else Qe=!1,he&&(t.flags&1048576)!==0&&Dd(t,tr,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var n=t.elementType,l=n._init;if(n=l(n._payload),t.type=n,typeof n=="function")Wo(n)?(e=pn(n,e),t.tag=1,t=Wf(null,t,n,e,a)):(t.tag=0,t=$s(null,t,n,e,a));else{if(n!=null){if(l=n.$$typeof,l===X){t.tag=11,t=Qf(null,t,n,e,a);break e}else if(l===Q){t.tag=14,t=Vf(null,t,n,e,a);break e}}throw t=ke(n)||n,Error(c(306,t,""))}}return t;case 0:return $s(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=pn(n,t.pendingProps),Wf(e,t,n,l,a);case 3:e:{if(Za(t,t.stateNode.containerInfo),e===null)throw Error(c(387));n=t.pendingProps;var r=t.memoizedState;l=r.element,ds(e,t),Vi(t,n,null,a);var p=t.memoizedState;if(n=p.cache,za(t,He,n),n!==r.cache&&ls(t,[He],a,!0),Qi(),n=p.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:p.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Ff(e,t,n,a);break e}else if(n!==l){l=wt(Error(c(424)),t),Bi(l),t=Ff(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(De=Ot(e.firstChild),et=t,he=!0,on=null,Lt=!0,a=Nf(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(_i(),n===l){t=ia(e,t,a);break e}Ke(e,t,n,a)}t=t.child}return t;case 26:return wr(e,t),e===null?(a=rh(t.type,null,t.pendingProps,null))?t.memoizedState=a:he||(a=t.type,e=t.pendingProps,n=Ur(bt.current).createElement(a),n[We]=t,n[tt]=e,Pe(n,a,e),Xe(n),t.stateNode=n):t.memoizedState=rh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return En(t),e===null&&he&&(n=t.stateNode=nh(t.type,t.pendingProps,bt.current),et=t,Lt=!0,l=De,Ba(t.type)?(Sc=l,De=Ot(n.firstChild)):De=l),Ke(e,t,t.pendingProps.children,a),wr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&he&&((l=n=De)&&(n=Sg(n,t.type,t.pendingProps,Lt),n!==null?(t.stateNode=n,et=t,De=Ot(n.firstChild),Lt=!1,l=!0):l=!1),l||sn(t)),En(t),l=t.type,r=t.pendingProps,p=e!==null?e.memoizedProps:null,n=r.children,bc(l,r)?n=null:p!==null&&bc(l,p)&&(t.flags|=32),t.memoizedState!==null&&(l=gs(e,t,Hx,null,null,a),hl._currentValue=l),wr(e,t),Ke(e,t,n,a),t.child;case 6:return e===null&&he&&((e=a=De)&&(a=zg(a,t.pendingProps,Lt),a!==null?(t.stateNode=a,et=t,De=null,e=!0):e=!1),e||sn(t)),null;case 13:return If(e,t,a);case 4:return Za(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Wn(t,null,n,a):Ke(e,t,n,a),t.child;case 11:return Qf(e,t,t.type,t.pendingProps,a);case 7:return Ke(e,t,t.pendingProps,a),t.child;case 8:return Ke(e,t,t.pendingProps.children,a),t.child;case 12:return Ke(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,za(t,t.type,n.value),Ke(e,t,n.children,a),t.child;case 9:return l=t.type._context,n=t.pendingProps.children,un(t),l=Fe(l),n=n(l),t.flags|=1,Ke(e,t,n,a),t.child;case 14:return Vf(e,t,t.type,t.pendingProps,a);case 15:return Zf(e,t,t.type,t.pendingProps,a);case 19:return tp(e,t,a);case 31:return n=t.pendingProps,a=t.mode,n={mode:n.mode,children:n.children},e===null?(a=Sr(n,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Wt(e.child,n),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return Kf(e,t,a);case 24:return un(t),n=Fe(He),e===null?(l=ss(),l===null&&(l=ze,r=rs(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=a),l=r),t.memoizedState={parent:n,cache:l},us(t),za(t,He,l)):((e.lanes&a)!==0&&(ds(e,t),Vi(t,null,null,a),Qi()),l=e.memoizedState,r=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),za(t,He,n)):(n=r.cache,za(t,He,n),n!==l.cache&&ls(t,[He],a,!0))),Ke(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function la(e){e.flags|=4}function np(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!dh(t)){if(t=jt.current,t!==null&&((ce&4194048)===ce?Ht!==null:(ce&62914560)!==ce&&(ce&536870912)===0||t!==Ht))throw Gi=cs,Ld;e.flags|=8192}}function zr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Nu():536870912,e.lanes|=t,ti|=t)}function Ii(e,t){if(!he)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Jx(e,t,a){var n=t.pendingProps;switch(ts(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return Me(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ta(He),ba(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ui(t)?la(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Nd())),Me(t),null;case 26:return a=t.memoizedState,e===null?(la(t),a!==null?(Me(t),np(t,a)):(Me(t),t.flags&=-16777217)):a?a!==e.memoizedState?(la(t),Me(t),np(t,a)):(Me(t),t.flags&=-16777217):(e.memoizedProps!==n&&la(t),Me(t),t.flags&=-16777217),null;case 27:ya(t),a=bt.current;var l=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==n&&la(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Me(t),null}e=$e.current,Ui(t)?Cd(t):(e=nh(l,n,a),t.stateNode=e,la(t))}return Me(t),null;case 5:if(ya(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&la(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Me(t),null}if(e=$e.current,Ui(t))Cd(t);else{switch(l=Ur(bt.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof n.is=="string"?l.createElement("select",{is:n.is}):l.createElement("select"),n.multiple?e.multiple=!0:n.size&&(e.size=n.size);break;default:e=typeof n.is=="string"?l.createElement(a,{is:n.is}):l.createElement(a)}}e[We]=t,e[tt]=n;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(Pe(e,a,n),a){case"button":case"input":case"select":case"textarea":e=!!n.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&la(t)}}return Me(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&la(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(e=bt.current,Ui(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=et,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[We]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Pp(e.nodeValue,a)),e||sn(t)}else e=Ur(e).createTextNode(n),e[We]=t,t.stateNode=e}return Me(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ui(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(c(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(c(317));l[We]=t}else _i(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Me(t),l=!1}else l=Nd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(na(t),t):(na(t),null)}if(na(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=n!==null,e=e!==null&&e.memoizedState!==null,a){n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool);var r=null;n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==l&&(n.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),zr(t,t.updateQueue),Me(t),null;case 4:return ba(),e===null&&pc(t.stateNode.containerInfo),Me(t),null;case 10:return ta(t.type),Me(t),null;case 19:if(Te(Ye),l=t.memoizedState,l===null)return Me(t),null;if(n=(t.flags&128)!==0,r=l.rendering,r===null)if(n)Ii(l,!1);else{if(Ce!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=br(e),r!==null){for(t.flags|=128,Ii(l,!1),e=r.updateQueue,t.updateQueue=e,zr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Md(a,e),a=a.sibling;return pe(Ye,Ye.current&1|2),t.child}e=e.sibling}l.tail!==null&&Le()>kr&&(t.flags|=128,n=!0,Ii(l,!1),t.lanes=4194304)}else{if(!n)if(e=br(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,zr(t,e),Ii(l,!0),l.tail===null&&l.tailMode==="hidden"&&!r.alternate&&!he)return Me(t),null}else 2*Le()-l.renderingStartTime>kr&&a!==536870912&&(t.flags|=128,n=!0,Ii(l,!1),t.lanes=4194304);l.isBackwards?(r.sibling=t.child,t.child=r):(e=l.last,e!==null?e.sibling=r:t.child=r,l.last=r)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Le(),t.sibling=null,e=Ye.current,pe(Ye,n?e&1|2:e&1),t):(Me(t),null);case 22:case 23:return na(t),ms(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),a=t.updateQueue,a!==null&&zr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&Te(dn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ta(He),Me(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function Px(e,t){switch(ts(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ta(He),ba(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ya(t),null;case 13:if(na(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));_i()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Te(Ye),null;case 4:return ba(),null;case 10:return ta(t.type),null;case 22:case 23:return na(t),ms(),e!==null&&Te(dn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ta(He),null;case 25:return null;default:return null}}function ip(e,t){switch(ts(t),t.tag){case 3:ta(He),ba();break;case 26:case 27:case 5:ya(t);break;case 4:ba();break;case 13:na(t);break;case 19:Te(Ye);break;case 10:ta(t.type);break;case 22:case 23:na(t),ms(),e!==null&&Te(dn);break;case 24:ta(He)}}function el(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var r=a.create,p=a.inst;n=r(),p.destroy=n}a=a.next}while(a!==l)}}catch(x){we(t,t.return,x)}}function Ma(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var r=l.next;n=r;do{if((n.tag&e)===e){var p=n.inst,x=p.destroy;if(x!==void 0){p.destroy=void 0,l=t;var z=a,M=x;try{M()}catch(L){we(l,z,L)}}}n=n.next}while(n!==r)}}catch(L){we(t,t.return,L)}}function lp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Qd(t,a)}catch(n){we(e,e.return,n)}}}function rp(e,t,a){a.props=pn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){we(e,t,n)}}function tl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(l){we(e,t,l)}}function Yt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){we(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){we(e,t,l)}else a.current=null}function op(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){we(e,e.return,l)}}function Gs(e,t,a){try{var n=e.stateNode;gg(n,e.type,a,t),n[tt]=t}catch(l){we(e,e.return,l)}}function sp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ba(e.type)||e.tag===4}function Xs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ba(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qs(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=$r));else if(n!==4&&(n===27&&Ba(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Qs(e,t,a),e=e.sibling;e!==null;)Qs(e,t,a),e=e.sibling}function Er(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Ba(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Er(e,t,a),e=e.sibling;e!==null;)Er(e,t,a),e=e.sibling}function cp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Pe(t,n,a),t[We]=e,t[tt]=a}catch(r){we(e,e.return,r)}}var ra=!1,Ne=!1,Vs=!1,up=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Wx(e,t){if(e=e.containerInfo,xc=qr,e=vd(e),Xo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var l=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var p=0,x=-1,z=-1,M=0,L=0,Y=e,C=null;t:for(;;){for(var $;Y!==a||l!==0&&Y.nodeType!==3||(x=p+l),Y!==r||n!==0&&Y.nodeType!==3||(z=p+n),Y.nodeType===3&&(p+=Y.nodeValue.length),($=Y.firstChild)!==null;)C=Y,Y=$;for(;;){if(Y===e)break t;if(C===a&&++M===l&&(x=p),C===r&&++L===n&&(z=p),($=Y.nextSibling)!==null)break;Y=C,C=Y.parentNode}Y=$}a=x===-1||z===-1?null:{start:x,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(gc={focusedElem:e,selectionRange:a},qr=!1,Ve=t;Ve!==null;)if(t=Ve,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Ve=e;else for(;Ve!==null;){switch(t=Ve,r=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,a=t,l=r.memoizedProps,r=r.memoizedState,n=a.stateNode;try{var I=pn(a.type,l,a.elementType===a.type);e=n.getSnapshotBeforeUpdate(I,r),n.__reactInternalSnapshotBeforeUpdate=e}catch(W){we(a,a.return,W)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)vc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":vc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,Ve=e;break}Ve=t.return}}function dp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Da(e,a),n&4&&el(5,a);break;case 1:if(Da(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(p){we(a,a.return,p)}else{var l=pn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(p){we(a,a.return,p)}}n&64&&lp(a),n&512&&tl(a,a.return);break;case 3:if(Da(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Qd(e,t)}catch(p){we(a,a.return,p)}}break;case 27:t===null&&n&4&&cp(a);case 26:case 5:Da(e,a),t===null&&n&4&&op(a),n&512&&tl(a,a.return);break;case 12:Da(e,a);break;case 13:Da(e,a),n&4&&hp(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=rg.bind(null,a),Eg(e,a))));break;case 22:if(n=a.memoizedState!==null||ra,!n){t=t!==null&&t.memoizedState!==null||Ne,l=ra;var r=Ne;ra=n,(Ne=t)&&!r?Ca(e,a,(a.subtreeFlags&8772)!==0):Da(e,a),ra=l,Ne=r}break;case 30:break;default:Da(e,a)}}function fp(e){var t=e.alternate;t!==null&&(e.alternate=null,fp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&jo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ae=null,it=!1;function oa(e,t,a){for(a=a.child;a!==null;)pp(e,t,a),a=a.sibling}function pp(e,t,a){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(Bt,a)}catch{}switch(a.tag){case 26:Ne||Yt(a,t),oa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ne||Yt(a,t);var n=Ae,l=it;Ba(a.type)&&(Ae=a.stateNode,it=!1),oa(e,t,a),ul(a.stateNode),Ae=n,it=l;break;case 5:Ne||Yt(a,t);case 6:if(n=Ae,l=it,Ae=null,oa(e,t,a),Ae=n,it=l,Ae!==null)if(it)try{(Ae.nodeType===9?Ae.body:Ae.nodeName==="HTML"?Ae.ownerDocument.body:Ae).removeChild(a.stateNode)}catch(r){we(a,t,r)}else try{Ae.removeChild(a.stateNode)}catch(r){we(a,t,r)}break;case 18:Ae!==null&&(it?(e=Ae,th(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),bl(e)):th(Ae,a.stateNode));break;case 4:n=Ae,l=it,Ae=a.stateNode.containerInfo,it=!0,oa(e,t,a),Ae=n,it=l;break;case 0:case 11:case 14:case 15:Ne||Ma(2,a,t),Ne||Ma(4,a,t),oa(e,t,a);break;case 1:Ne||(Yt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&rp(a,t,n)),oa(e,t,a);break;case 21:oa(e,t,a);break;case 22:Ne=(n=Ne)||a.memoizedState!==null,oa(e,t,a),Ne=n;break;default:oa(e,t,a)}}function hp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{bl(e)}catch(a){we(t,t.return,a)}}function Fx(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new up),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new up),t;default:throw Error(c(435,e.tag))}}function Zs(e,t){var a=Fx(e);t.forEach(function(n){var l=og.bind(null,e,n);a.has(n)||(a.add(n),n.then(l,l))})}function dt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n],r=e,p=t,x=p;e:for(;x!==null;){switch(x.tag){case 27:if(Ba(x.type)){Ae=x.stateNode,it=!1;break e}break;case 5:Ae=x.stateNode,it=!1;break e;case 3:case 4:Ae=x.stateNode.containerInfo,it=!0;break e}x=x.return}if(Ae===null)throw Error(c(160));pp(r,p,l),Ae=null,it=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)mp(t,e),t=t.sibling}var Ct=null;function mp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:dt(t,e),ft(e),n&4&&(Ma(3,e,e.return),el(3,e),Ma(5,e,e.return));break;case 1:dt(t,e),ft(e),n&512&&(Ne||a===null||Yt(a,a.return)),n&64&&ra&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var l=Ct;if(dt(t,e),ft(e),n&512&&(Ne||a===null||Yt(a,a.return)),n&4){var r=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,l=l.ownerDocument||l;t:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[ji]||r[We]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Pe(r,n,a),r[We]=e,Xe(r),n=r;break e;case"link":var p=ch("link","href",l).get(n+(a.href||""));if(p){for(var x=0;x<p.length;x++)if(r=p[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){p.splice(x,1);break t}}r=l.createElement(n),Pe(r,n,a),l.head.appendChild(r);break;case"meta":if(p=ch("meta","content",l).get(n+(a.content||""))){for(x=0;x<p.length;x++)if(r=p[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){p.splice(x,1);break t}}r=l.createElement(n),Pe(r,n,a),l.head.appendChild(r);break;default:throw Error(c(468,n))}r[We]=e,Xe(r),n=r}e.stateNode=n}else uh(l,e.type,e.stateNode);else e.stateNode=sh(l,n,e.memoizedProps);else r!==n?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,n===null?uh(l,e.type,e.stateNode):sh(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Gs(e,e.memoizedProps,a.memoizedProps)}break;case 27:dt(t,e),ft(e),n&512&&(Ne||a===null||Yt(a,a.return)),a!==null&&n&4&&Gs(e,e.memoizedProps,a.memoizedProps);break;case 5:if(dt(t,e),ft(e),n&512&&(Ne||a===null||Yt(a,a.return)),e.flags&32){l=e.stateNode;try{On(l,"")}catch($){we(e,e.return,$)}}n&4&&e.stateNode!=null&&(l=e.memoizedProps,Gs(e,l,a!==null?a.memoizedProps:l)),n&1024&&(Vs=!0);break;case 6:if(dt(t,e),ft(e),n&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch($){we(e,e.return,$)}}break;case 3:if(Lr=null,l=Ct,Ct=_r(t.containerInfo),dt(t,e),Ct=l,ft(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{bl(t.containerInfo)}catch($){we(e,e.return,$)}Vs&&(Vs=!1,xp(e));break;case 4:n=Ct,Ct=_r(e.stateNode.containerInfo),dt(t,e),ft(e),Ct=n;break;case 12:dt(t,e),ft(e);break;case 13:dt(t,e),ft(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Is=Le()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zs(e,n)));break;case 22:l=e.memoizedState!==null;var z=a!==null&&a.memoizedState!==null,M=ra,L=Ne;if(ra=M||l,Ne=L||z,dt(t,e),Ne=L,ra=M,ft(e),n&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(a===null||z||ra||Ne||hn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){z=a=t;try{if(r=z.stateNode,l)p=r.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none";else{x=z.stateNode;var Y=z.memoizedProps.style,C=Y!=null&&Y.hasOwnProperty("display")?Y.display:null;x.style.display=C==null||typeof C=="boolean"?"":(""+C).trim()}}catch($){we(z,z.return,$)}}}else if(t.tag===6){if(a===null){z=t;try{z.stateNode.nodeValue=l?"":z.memoizedProps}catch($){we(z,z.return,$)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Zs(e,a))));break;case 19:dt(t,e),ft(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zs(e,n)));break;case 30:break;case 21:break;default:dt(t,e),ft(e)}}function ft(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(sp(n)){a=n;break}n=n.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var l=a.stateNode,r=Xs(e);Er(e,r,l);break;case 5:var p=a.stateNode;a.flags&32&&(On(p,""),a.flags&=-33);var x=Xs(e);Er(e,x,p);break;case 3:case 4:var z=a.stateNode.containerInfo,M=Xs(e);Qs(e,M,z);break;default:throw Error(c(161))}}catch(L){we(e,e.return,L)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;xp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Da(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)dp(e,t.alternate,t),t=t.sibling}function hn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ma(4,t,t.return),hn(t);break;case 1:Yt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&rp(t,t.return,a),hn(t);break;case 27:ul(t.stateNode);case 26:case 5:Yt(t,t.return),hn(t);break;case 22:t.memoizedState===null&&hn(t);break;case 30:hn(t);break;default:hn(t)}e=e.sibling}}function Ca(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,l=e,r=t,p=r.flags;switch(r.tag){case 0:case 11:case 15:Ca(l,r,a),el(4,r);break;case 1:if(Ca(l,r,a),n=r,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(M){we(n,n.return,M)}if(n=r,l=n.updateQueue,l!==null){var x=n.stateNode;try{var z=l.shared.hiddenCallbacks;if(z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<z.length;l++)Xd(z[l],x)}catch(M){we(n,n.return,M)}}a&&p&64&&lp(r),tl(r,r.return);break;case 27:cp(r);case 26:case 5:Ca(l,r,a),a&&n===null&&p&4&&op(r),tl(r,r.return);break;case 12:Ca(l,r,a);break;case 13:Ca(l,r,a),a&&p&4&&hp(l,r);break;case 22:r.memoizedState===null&&Ca(l,r,a),tl(r,r.return);break;case 30:break;default:Ca(l,r,a)}t=t.sibling}}function Ks(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Hi(a))}function Js(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hi(e))}function qt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)gp(e,t,a,n),t=t.sibling}function gp(e,t,a,n){var l=t.flags;switch(t.tag){case 0:case 11:case 15:qt(e,t,a,n),l&2048&&el(9,t);break;case 1:qt(e,t,a,n);break;case 3:qt(e,t,a,n),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hi(e)));break;case 12:if(l&2048){qt(e,t,a,n),e=t.stateNode;try{var r=t.memoizedProps,p=r.id,x=r.onPostCommit;typeof x=="function"&&x(p,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(z){we(t,t.return,z)}}else qt(e,t,a,n);break;case 13:qt(e,t,a,n);break;case 23:break;case 22:r=t.stateNode,p=t.alternate,t.memoizedState!==null?r._visibility&2?qt(e,t,a,n):al(e,t):r._visibility&2?qt(e,t,a,n):(r._visibility|=2,Fn(e,t,a,n,(t.subtreeFlags&10256)!==0)),l&2048&&Ks(p,t);break;case 24:qt(e,t,a,n),l&2048&&Js(t.alternate,t);break;default:qt(e,t,a,n)}}function Fn(e,t,a,n,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var r=e,p=t,x=a,z=n,M=p.flags;switch(p.tag){case 0:case 11:case 15:Fn(r,p,x,z,l),el(8,p);break;case 23:break;case 22:var L=p.stateNode;p.memoizedState!==null?L._visibility&2?Fn(r,p,x,z,l):al(r,p):(L._visibility|=2,Fn(r,p,x,z,l)),l&&M&2048&&Ks(p.alternate,p);break;case 24:Fn(r,p,x,z,l),l&&M&2048&&Js(p.alternate,p);break;default:Fn(r,p,x,z,l)}t=t.sibling}}function al(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:al(a,n),l&2048&&Ks(n.alternate,n);break;case 24:al(a,n),l&2048&&Js(n.alternate,n);break;default:al(a,n)}t=t.sibling}}var nl=8192;function In(e){if(e.subtreeFlags&nl)for(e=e.child;e!==null;)bp(e),e=e.sibling}function bp(e){switch(e.tag){case 26:In(e),e.flags&nl&&e.memoizedState!==null&&_g(Ct,e.memoizedState,e.memoizedProps);break;case 5:In(e);break;case 3:case 4:var t=Ct;Ct=_r(e.stateNode.containerInfo),In(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=nl,nl=16777216,In(e),nl=t):In(e));break;default:In(e)}}function yp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function il(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ve=n,wp(n,e)}yp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vp(e),e=e.sibling}function vp(e){switch(e.tag){case 0:case 11:case 15:il(e),e.flags&2048&&Ma(9,e,e.return);break;case 3:il(e);break;case 12:il(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,jr(e)):il(e);break;default:il(e)}}function jr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ve=n,wp(n,e)}yp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ma(8,t,t.return),jr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,jr(t));break;default:jr(t)}e=e.sibling}}function wp(e,t){for(;Ve!==null;){var a=Ve;switch(a.tag){case 0:case 11:case 15:Ma(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Hi(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Ve=n;else e:for(a=e;Ve!==null;){n=Ve;var l=n.sibling,r=n.return;if(fp(n),n===a){Ve=null;break e}if(l!==null){l.return=r,Ve=l;break e}Ve=r}}}var Ix={getCacheForType:function(e){var t=Fe(He),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},eg=typeof WeakMap=="function"?WeakMap:Map,xe=0,ze=null,le=null,ce=0,ge=0,pt=null,Oa=!1,ei=!1,Ps=!1,sa=0,Ce=0,Na=0,mn=0,Ws=0,kt=0,ti=0,ll=null,lt=null,Fs=!1,Is=0,kr=1/0,Tr=null,$a=null,Je=0,Ua=null,ai=null,ni=0,ec=0,tc=null,Sp=null,rl=0,ac=null;function ht(){if((xe&2)!==0&&ce!==0)return ce&-ce;if(N.T!==null){var e=Xn;return e!==0?e:cc()}return _u()}function zp(){kt===0&&(kt=(ce&536870912)===0||he?Ou():536870912);var e=jt.current;return e!==null&&(e.flags|=32),kt}function mt(e,t,a){(e===ze&&(ge===2||ge===9)||e.cancelPendingCommit!==null)&&(ii(e,0),_a(e,ce,kt,!1)),Ei(e,a),((xe&2)===0||e!==ze)&&(e===ze&&((xe&2)===0&&(mn|=a),Ce===4&&_a(e,ce,kt,!1)),Gt(e))}function Ep(e,t,a){if((xe&6)!==0)throw Error(c(327));var n=!a&&(t&124)===0&&(t&e.expiredLanes)===0||zi(e,t),l=n?ng(e,t):lc(e,t,!0),r=n;do{if(l===0){ei&&!n&&_a(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!tg(a)){l=lc(e,t,!1),r=!1;continue}if(l===2){if(r=t,e.errorRecoveryDisabledLanes&r)var p=0;else p=e.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){t=p;e:{var x=e;l=ll;var z=x.current.memoizedState.isDehydrated;if(z&&(ii(x,p).flags|=256),p=lc(x,p,!1),p!==2){if(Ps&&!z){x.errorRecoveryDisabledLanes|=r,mn|=r,l=4;break e}r=lt,lt=l,r!==null&&(lt===null?lt=r:lt.push.apply(lt,r))}l=p}if(r=!1,l!==2)continue}}if(l===1){ii(e,0),_a(e,t,0,!0);break}e:{switch(n=e,r=l,r){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:_a(n,t,kt,!Oa);break e;case 2:lt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(l=Is+300-Le(),10<l)){if(_a(n,t,kt,!Oa),Bl(n,0,!0)!==0)break e;n.timeoutHandle=Ip(jp.bind(null,n,a,lt,Tr,Fs,t,kt,mn,ti,Oa,r,2,-0,0),l);break e}jp(n,a,lt,Tr,Fs,t,kt,mn,ti,Oa,r,0,-0,0)}}break}while(!0);Gt(e)}function jp(e,t,a,n,l,r,p,x,z,M,L,Y,C,$){if(e.timeoutHandle=-1,Y=t.subtreeFlags,(Y&8192||(Y&16785408)===16785408)&&(pl={stylesheets:null,count:0,unsuspend:Ug},bp(t),Y=Bg(),Y!==null)){e.cancelPendingCommit=Y(Cp.bind(null,e,t,r,a,n,l,p,x,z,L,1,C,$)),_a(e,r,p,!M);return}Cp(e,t,r,a,n,l,p,x,z)}function tg(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],r=l.getSnapshot;l=l.value;try{if(!ct(r(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _a(e,t,a,n){t&=~Ws,t&=~mn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var r=31-st(l),p=1<<r;n[r]=-1,l&=~p}a!==0&&$u(e,a,t)}function Ar(){return(xe&6)===0?(ol(0),!1):!0}function nc(){if(le!==null){if(ge===0)var e=le.return;else e=le,ea=cn=null,vs(e),Pn=null,Wi=0,e=le;for(;e!==null;)ip(e.alternate,e),e=e.return;le=null}}function ii(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,yg(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),nc(),ze=e,le=a=Wt(e.current,null),ce=t,ge=0,pt=null,Oa=!1,ei=zi(e,t),Ps=!1,ti=kt=Ws=mn=Na=Ce=0,lt=ll=null,Fs=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-st(n),r=1<<l;t|=e[l],n&=~r}return sa=t,Pl(),a}function kp(e,t){ae=null,N.H=mr,t===qi||t===lr?(t=qd(),ge=3):t===Ld?(t=qd(),ge=4):ge=t===Xf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,pt=t,le===null&&(Ce=1,vr(e,wt(t,e.current)))}function Tp(){var e=N.H;return N.H=mr,e===null?mr:e}function Ap(){var e=N.A;return N.A=Ix,e}function ic(){Ce=4,Oa||(ce&4194048)!==ce&&jt.current!==null||(ei=!0),(Na&134217727)===0&&(mn&134217727)===0||ze===null||_a(ze,ce,kt,!1)}function lc(e,t,a){var n=xe;xe|=2;var l=Tp(),r=Ap();(ze!==e||ce!==t)&&(Tr=null,ii(e,t)),t=!1;var p=Ce;e:do try{if(ge!==0&&le!==null){var x=le,z=pt;switch(ge){case 8:nc(),p=6;break e;case 3:case 2:case 9:case 6:jt.current===null&&(t=!0);var M=ge;if(ge=0,pt=null,li(e,x,z,M),a&&ei){p=0;break e}break;default:M=ge,ge=0,pt=null,li(e,x,z,M)}}ag(),p=Ce;break}catch(L){kp(e,L)}while(!0);return t&&e.shellSuspendCounter++,ea=cn=null,xe=n,N.H=l,N.A=r,le===null&&(ze=null,ce=0,Pl()),p}function ag(){for(;le!==null;)Rp(le)}function ng(e,t){var a=xe;xe|=2;var n=Tp(),l=Ap();ze!==e||ce!==t?(Tr=null,kr=Le()+500,ii(e,t)):ei=zi(e,t);e:do try{if(ge!==0&&le!==null){t=le;var r=pt;t:switch(ge){case 1:ge=0,pt=null,li(e,t,r,1);break;case 2:case 9:if(Hd(r)){ge=0,pt=null,Mp(t);break}t=function(){ge!==2&&ge!==9||ze!==e||(ge=7),Gt(e)},r.then(t,t);break e;case 3:ge=7;break e;case 4:ge=5;break e;case 7:Hd(r)?(ge=0,pt=null,Mp(t)):(ge=0,pt=null,li(e,t,r,7));break;case 5:var p=null;switch(le.tag){case 26:p=le.memoizedState;case 5:case 27:var x=le;if(!p||dh(p)){ge=0,pt=null;var z=x.sibling;if(z!==null)le=z;else{var M=x.return;M!==null?(le=M,Rr(M)):le=null}break t}}ge=0,pt=null,li(e,t,r,5);break;case 6:ge=0,pt=null,li(e,t,r,6);break;case 8:nc(),Ce=6;break e;default:throw Error(c(462))}}ig();break}catch(L){kp(e,L)}while(!0);return ea=cn=null,N.H=n,N.A=l,xe=a,le!==null?0:(ze=null,ce=0,Pl(),Ce)}function ig(){for(;le!==null&&!jn();)Rp(le)}function Rp(e){var t=ap(e.alternate,e,sa);e.memoizedProps=e.pendingProps,t===null?Rr(e):le=t}function Mp(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Pf(a,t,t.pendingProps,t.type,void 0,ce);break;case 11:t=Pf(a,t,t.pendingProps,t.type.render,t.ref,ce);break;case 5:vs(t);default:ip(a,t),t=le=Md(t,sa),t=ap(a,t,sa)}e.memoizedProps=e.pendingProps,t===null?Rr(e):le=t}function li(e,t,a,n){ea=cn=null,vs(t),Pn=null,Wi=0;var l=t.return;try{if(Zx(e,l,t,a,ce)){Ce=1,vr(e,wt(a,e.current)),le=null;return}}catch(r){if(l!==null)throw le=l,r;Ce=1,vr(e,wt(a,e.current)),le=null;return}t.flags&32768?(he||n===1?e=!0:ei||(ce&536870912)!==0?e=!1:(Oa=e=!0,(n===2||n===9||n===3||n===6)&&(n=jt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Dp(t,e)):Rr(t)}function Rr(e){var t=e;do{if((t.flags&32768)!==0){Dp(t,Oa);return}e=t.return;var a=Jx(t.alternate,t,sa);if(a!==null){le=a;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);Ce===0&&(Ce=5)}function Dp(e,t){do{var a=Px(e.alternate,e);if(a!==null){a.flags&=32767,le=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=a}while(e!==null);Ce=6,le=null}function Cp(e,t,a,n,l,r,p,x,z){e.cancelPendingCommit=null;do Mr();while(Je!==0);if((xe&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(r=t.lanes|t.childLanes,r|=Jo,Um(e,a,r,p,x,z),e===ze&&(le=ze=null,ce=0),ai=t,Ua=e,ni=a,ec=r,tc=l,Sp=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,sg(Kt,function(){return _p(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=N.T,N.T=null,l=G.p,G.p=2,p=xe,xe|=4;try{Wx(e,t,a)}finally{xe=p,G.p=l,N.T=n}}Je=1,Op(),Np(),$p()}}function Op(){if(Je===1){Je=0;var e=Ua,t=ai,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=N.T,N.T=null;var n=G.p;G.p=2;var l=xe;xe|=4;try{mp(t,e);var r=gc,p=vd(e.containerInfo),x=r.focusedElem,z=r.selectionRange;if(p!==x&&x&&x.ownerDocument&&yd(x.ownerDocument.documentElement,x)){if(z!==null&&Xo(x)){var M=z.start,L=z.end;if(L===void 0&&(L=M),"selectionStart"in x)x.selectionStart=M,x.selectionEnd=Math.min(L,x.value.length);else{var Y=x.ownerDocument||document,C=Y&&Y.defaultView||window;if(C.getSelection){var $=C.getSelection(),I=x.textContent.length,W=Math.min(z.start,I),ve=z.end===void 0?W:Math.min(z.end,I);!$.extend&&W>ve&&(p=ve,ve=W,W=p);var A=bd(x,W),j=bd(x,ve);if(A&&j&&($.rangeCount!==1||$.anchorNode!==A.node||$.anchorOffset!==A.offset||$.focusNode!==j.node||$.focusOffset!==j.offset)){var R=Y.createRange();R.setStart(A.node,A.offset),$.removeAllRanges(),W>ve?($.addRange(R),$.extend(j.node,j.offset)):(R.setEnd(j.node,j.offset),$.addRange(R))}}}}for(Y=[],$=x;$=$.parentNode;)$.nodeType===1&&Y.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof x.focus=="function"&&x.focus(),x=0;x<Y.length;x++){var H=Y[x];H.element.scrollLeft=H.left,H.element.scrollTop=H.top}}qr=!!xc,gc=xc=null}finally{xe=l,G.p=n,N.T=a}}e.current=t,Je=2}}function Np(){if(Je===2){Je=0;var e=Ua,t=ai,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=N.T,N.T=null;var n=G.p;G.p=2;var l=xe;xe|=4;try{dp(e,t.alternate,t)}finally{xe=l,G.p=n,N.T=a}}Je=3}}function $p(){if(Je===4||Je===3){Je=0,Nl();var e=Ua,t=ai,a=ni,n=Sp;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Je=5:(Je=0,ai=Ua=null,Up(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&($a=null),zo(a),t=t.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(Bt,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=N.T,l=G.p,G.p=2,N.T=null;try{for(var r=e.onRecoverableError,p=0;p<n.length;p++){var x=n[p];r(x.value,{componentStack:x.stack})}}finally{N.T=t,G.p=l}}(ni&3)!==0&&Mr(),Gt(e),l=e.pendingLanes,(a&4194090)!==0&&(l&42)!==0?e===ac?rl++:(rl=0,ac=e):rl=0,ol(0)}}function Up(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Hi(t)))}function Mr(e){return Op(),Np(),$p(),_p()}function _p(){if(Je!==5)return!1;var e=Ua,t=ec;ec=0;var a=zo(ni),n=N.T,l=G.p;try{G.p=32>a?32:a,N.T=null,a=tc,tc=null;var r=Ua,p=ni;if(Je=0,ai=Ua=null,ni=0,(xe&6)!==0)throw Error(c(331));var x=xe;if(xe|=4,vp(r.current),gp(r,r.current,p,a),xe=x,ol(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(Bt,r)}catch{}return!0}finally{G.p=l,N.T=n,Up(e,t)}}function Bp(e,t,a){t=wt(a,t),t=Ns(e.stateNode,t,2),e=ka(e,t,2),e!==null&&(Ei(e,2),Gt(e))}function we(e,t,a){if(e.tag===3)Bp(e,e,a);else for(;t!==null;){if(t.tag===3){Bp(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&($a===null||!$a.has(n))){e=wt(a,e),a=qf(2),n=ka(t,a,2),n!==null&&(Gf(a,n,t,e),Ei(n,2),Gt(n));break}}t=t.return}}function rc(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new eg;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(Ps=!0,l.add(a),e=lg.bind(null,e,t,a),t.then(e,e))}function lg(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ze===e&&(ce&a)===a&&(Ce===4||Ce===3&&(ce&62914560)===ce&&300>Le()-Is?(xe&2)===0&&ii(e,0):Ws|=a,ti===ce&&(ti=0)),Gt(e)}function Lp(e,t){t===0&&(t=Nu()),e=Hn(e,t),e!==null&&(Ei(e,t),Gt(e))}function rg(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Lp(e,a)}function og(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(c(314))}n!==null&&n.delete(t),Lp(e,a)}function sg(e,t){return Ja(e,t)}var Dr=null,ri=null,oc=!1,Cr=!1,sc=!1,xn=0;function Gt(e){e!==ri&&e.next===null&&(ri===null?Dr=ri=e:ri=ri.next=e),Cr=!0,oc||(oc=!0,ug())}function ol(e,t){if(!sc&&Cr){sc=!0;do for(var a=!1,n=Dr;n!==null;){if(e!==0){var l=n.pendingLanes;if(l===0)var r=0;else{var p=n.suspendedLanes,x=n.pingedLanes;r=(1<<31-st(42|e)+1)-1,r&=l&~(p&~x),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,Gp(n,r))}else r=ce,r=Bl(n,n===ze?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||zi(n,r)||(a=!0,Gp(n,r));n=n.next}while(a);sc=!1}}function cg(){Hp()}function Hp(){Cr=oc=!1;var e=0;xn!==0&&(bg()&&(e=xn),xn=0);for(var t=Le(),a=null,n=Dr;n!==null;){var l=n.next,r=Yp(n,t);r===0?(n.next=null,a===null?Dr=l:a.next=l,l===null&&(ri=a)):(a=n,(e!==0||(r&3)!==0)&&(Cr=!0)),n=l}ol(e)}function Yp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var p=31-st(r),x=1<<p,z=l[p];z===-1?((x&a)===0||(x&n)!==0)&&(l[p]=$m(x,t)):z<=t&&(e.expiredLanes|=x),r&=~x}if(t=ze,a=ce,a=Bl(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(ge===2||ge===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Pa(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||zi(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Pa(n),zo(a)){case 2:case 8:a=wi;break;case 32:a=Kt;break;case 268435456:a=Si;break;default:a=Kt}return n=qp.bind(null,e),a=Ja(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Pa(n),e.callbackPriority=2,e.callbackNode=null,2}function qp(e,t){if(Je!==0&&Je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Mr()&&e.callbackNode!==a)return null;var n=ce;return n=Bl(e,e===ze?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Ep(e,n,t),Yp(e,Le()),e.callbackNode!=null&&e.callbackNode===a?qp.bind(null,e):null)}function Gp(e,t){if(Mr())return null;Ep(e,t,!0)}function ug(){vg(function(){(xe&6)!==0?Ja(Wa,cg):Hp()})}function cc(){return xn===0&&(xn=Ou()),xn}function Xp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gl(""+e)}function Qp(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function dg(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var r=Xp((l[tt]||null).action),p=n.submitter;p&&(t=(t=p[tt]||null)?Xp(t.formAction):p.getAttribute("formAction"),t!==null&&(r=t,p=null));var x=new Zl("action","action",null,n,l);e.push({event:x,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(xn!==0){var z=p?Qp(l,p):new FormData(l);Rs(a,{pending:!0,data:z,method:l.method,action:r},null,z)}}else typeof r=="function"&&(x.preventDefault(),z=p?Qp(l,p):new FormData(l),Rs(a,{pending:!0,data:z,method:l.method,action:r},r,z))},currentTarget:l}]})}}for(var uc=0;uc<Ko.length;uc++){var dc=Ko[uc],fg=dc.toLowerCase(),pg=dc[0].toUpperCase()+dc.slice(1);Dt(fg,"on"+pg)}Dt(zd,"onAnimationEnd"),Dt(Ed,"onAnimationIteration"),Dt(jd,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(Mx,"onTransitionRun"),Dt(Dx,"onTransitionStart"),Dt(Cx,"onTransitionCancel"),Dt(kd,"onTransitionEnd"),Mn("onMouseEnter",["mouseout","mouseover"]),Mn("onMouseLeave",["mouseout","mouseover"]),Mn("onPointerEnter",["pointerout","pointerover"]),Mn("onPointerLeave",["pointerout","pointerover"]),Ia("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ia("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ia("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ia("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ia("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ia("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function Vp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var p=n.length-1;0<=p;p--){var x=n[p],z=x.instance,M=x.currentTarget;if(x=x.listener,z!==r&&l.isPropagationStopped())break e;r=x,l.currentTarget=M;try{r(l)}catch(L){yr(L)}l.currentTarget=null,r=z}else for(p=0;p<n.length;p++){if(x=n[p],z=x.instance,M=x.currentTarget,x=x.listener,z!==r&&l.isPropagationStopped())break e;r=x,l.currentTarget=M;try{r(l)}catch(L){yr(L)}l.currentTarget=null,r=z}}}}function re(e,t){var a=t[Eo];a===void 0&&(a=t[Eo]=new Set);var n=e+"__bubble";a.has(n)||(Zp(t,e,2,!1),a.add(n))}function fc(e,t,a){var n=0;t&&(n|=4),Zp(a,e,n,t)}var Or="_reactListening"+Math.random().toString(36).slice(2);function pc(e){if(!e[Or]){e[Or]=!0,Lu.forEach(function(a){a!=="selectionchange"&&(hg.has(a)||fc(a,!1,e),fc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Or]||(t[Or]=!0,fc("selectionchange",!1,t))}}function Zp(e,t,a,n){switch(gh(t)){case 2:var l=Yg;break;case 8:l=qg;break;default:l=Tc}a=l.bind(null,t,a,e),l=void 0,!$o||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function hc(e,t,a,n,l){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var p=n.tag;if(p===3||p===4){var x=n.stateNode.containerInfo;if(x===l)break;if(p===4)for(p=n.return;p!==null;){var z=p.tag;if((z===3||z===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;x!==null;){if(p=Tn(x),p===null)return;if(z=p.tag,z===5||z===6||z===26||z===27){n=r=p;continue e}x=x.parentNode}}n=n.return}Iu(function(){var M=r,L=Oo(a),Y=[];e:{var C=Td.get(e);if(C!==void 0){var $=Zl,I=e;switch(e){case"keypress":if(Ql(a)===0)break e;case"keydown":case"keyup":$=sx;break;case"focusin":I="focus",$=Lo;break;case"focusout":I="blur",$=Lo;break;case"beforeblur":case"afterblur":$=Lo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=ad;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Pm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=dx;break;case zd:case Ed:case jd:$=Im;break;case kd:$=px;break;case"scroll":case"scrollend":$=Km;break;case"wheel":$=mx;break;case"copy":case"cut":case"paste":$=tx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=id;break;case"toggle":case"beforetoggle":$=gx}var W=(t&4)!==0,ve=!W&&(e==="scroll"||e==="scrollend"),A=W?C!==null?C+"Capture":null:C;W=[];for(var j=M,R;j!==null;){var H=j;if(R=H.stateNode,H=H.tag,H!==5&&H!==26&&H!==27||R===null||A===null||(H=Ti(j,A),H!=null&&W.push(cl(j,H,R))),ve)break;j=j.return}0<W.length&&(C=new $(C,I,null,a,L),Y.push({event:C,listeners:W}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",$=e==="mouseout"||e==="pointerout",C&&a!==Co&&(I=a.relatedTarget||a.fromElement)&&(Tn(I)||I[kn]))break e;if(($||C)&&(C=L.window===L?L:(C=L.ownerDocument)?C.defaultView||C.parentWindow:window,$?(I=a.relatedTarget||a.toElement,$=M,I=I?Tn(I):null,I!==null&&(ve=h(I),W=I.tag,I!==ve||W!==5&&W!==27&&W!==6)&&(I=null)):($=null,I=M),$!==I)){if(W=ad,H="onMouseLeave",A="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(W=id,H="onPointerLeave",A="onPointerEnter",j="pointer"),ve=$==null?C:ki($),R=I==null?C:ki(I),C=new W(H,j+"leave",$,a,L),C.target=ve,C.relatedTarget=R,H=null,Tn(L)===M&&(W=new W(A,j+"enter",I,a,L),W.target=R,W.relatedTarget=ve,H=W),ve=H,$&&I)t:{for(W=$,A=I,j=0,R=W;R;R=oi(R))j++;for(R=0,H=A;H;H=oi(H))R++;for(;0<j-R;)W=oi(W),j--;for(;0<R-j;)A=oi(A),R--;for(;j--;){if(W===A||A!==null&&W===A.alternate)break t;W=oi(W),A=oi(A)}W=null}else W=null;$!==null&&Kp(Y,C,$,W,!1),I!==null&&ve!==null&&Kp(Y,ve,I,W,!0)}}e:{if(C=M?ki(M):window,$=C.nodeName&&C.nodeName.toLowerCase(),$==="select"||$==="input"&&C.type==="file")var Z=fd;else if(ud(C))if(pd)Z=Tx;else{Z=jx;var ie=Ex}else $=C.nodeName,!$||$.toLowerCase()!=="input"||C.type!=="checkbox"&&C.type!=="radio"?M&&Do(M.elementType)&&(Z=fd):Z=kx;if(Z&&(Z=Z(e,M))){dd(Y,Z,a,L);break e}ie&&ie(e,C,M),e==="focusout"&&M&&C.type==="number"&&M.memoizedProps.value!=null&&Mo(C,"number",C.value)}switch(ie=M?ki(M):window,e){case"focusin":(ud(ie)||ie.contentEditable==="true")&&(_n=ie,Qo=M,$i=null);break;case"focusout":$i=Qo=_n=null;break;case"mousedown":Vo=!0;break;case"contextmenu":case"mouseup":case"dragend":Vo=!1,wd(Y,a,L);break;case"selectionchange":if(Rx)break;case"keydown":case"keyup":wd(Y,a,L)}var J;if(Yo)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else Un?sd(e,a)&&(F="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(F="onCompositionStart");F&&(ld&&a.locale!=="ko"&&(Un||F!=="onCompositionStart"?F==="onCompositionEnd"&&Un&&(J=ed()):(Sa=L,Uo="value"in Sa?Sa.value:Sa.textContent,Un=!0)),ie=Nr(M,F),0<ie.length&&(F=new nd(F,e,null,a,L),Y.push({event:F,listeners:ie}),J?F.data=J:(J=cd(a),J!==null&&(F.data=J)))),(J=yx?vx(e,a):wx(e,a))&&(F=Nr(M,"onBeforeInput"),0<F.length&&(ie=new nd("onBeforeInput","beforeinput",null,a,L),Y.push({event:ie,listeners:F}),ie.data=J)),dg(Y,e,M,a,L)}Vp(Y,t)})}function cl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Nr(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=Ti(e,a),l!=null&&n.unshift(cl(e,l,r)),l=Ti(e,t),l!=null&&n.push(cl(e,l,r))),e.tag===3)return n;e=e.return}return[]}function oi(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Kp(e,t,a,n,l){for(var r=t._reactName,p=[];a!==null&&a!==n;){var x=a,z=x.alternate,M=x.stateNode;if(x=x.tag,z!==null&&z===n)break;x!==5&&x!==26&&x!==27||M===null||(z=M,l?(M=Ti(a,r),M!=null&&p.unshift(cl(a,M,z))):l||(M=Ti(a,r),M!=null&&p.push(cl(a,M,z)))),a=a.return}p.length!==0&&e.push({event:t,listeners:p})}var mg=/\r\n?/g,xg=/\u0000|\uFFFD/g;function Jp(e){return(typeof e=="string"?e:""+e).replace(mg,`
`).replace(xg,"")}function Pp(e,t){return t=Jp(t),Jp(e)===t}function $r(){}function ye(e,t,a,n,l,r){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||On(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&On(e,""+n);break;case"className":Hl(e,"class",n);break;case"tabIndex":Hl(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Hl(e,a,n);break;case"style":Wu(e,n,r);break;case"data":if(t!=="object"){Hl(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Gl(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&ye(e,t,"name",l.name,l,null),ye(e,t,"formEncType",l.formEncType,l,null),ye(e,t,"formMethod",l.formMethod,l,null),ye(e,t,"formTarget",l.formTarget,l,null)):(ye(e,t,"encType",l.encType,l,null),ye(e,t,"method",l.method,l,null),ye(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Gl(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=$r);break;case"onScroll":n!=null&&re("scroll",e);break;case"onScrollEnd":n!=null&&re("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Gl(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":re("beforetoggle",e),re("toggle",e),Ll(e,"popover",n);break;case"xlinkActuate":Jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Jt(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Jt(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Jt(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Jt(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Ll(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Vm.get(a)||a,Ll(e,a,n))}}function mc(e,t,a,n,l,r){switch(a){case"style":Wu(e,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof n=="string"?On(e,n):(typeof n=="number"||typeof n=="bigint")&&On(e,""+n);break;case"onScroll":n!=null&&re("scroll",e);break;case"onScrollEnd":n!=null&&re("scrollend",e);break;case"onClick":n!=null&&(e.onclick=$r);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Hu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),t=a.slice(2,l?a.length-7:void 0),r=e[tt]||null,r=r!=null?r[a]:null,typeof r=="function"&&e.removeEventListener(t,r,l),typeof n=="function")){typeof r!="function"&&r!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,l);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):Ll(e,a,n)}}}function Pe(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":re("error",e),re("load",e);var n=!1,l=!1,r;for(r in a)if(a.hasOwnProperty(r)){var p=a[r];if(p!=null)switch(r){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ye(e,t,r,p,a,null)}}l&&ye(e,t,"srcSet",a.srcSet,a,null),n&&ye(e,t,"src",a.src,a,null);return;case"input":re("invalid",e);var x=r=p=l=null,z=null,M=null;for(n in a)if(a.hasOwnProperty(n)){var L=a[n];if(L!=null)switch(n){case"name":l=L;break;case"type":p=L;break;case"checked":z=L;break;case"defaultChecked":M=L;break;case"value":r=L;break;case"defaultValue":x=L;break;case"children":case"dangerouslySetInnerHTML":if(L!=null)throw Error(c(137,t));break;default:ye(e,t,n,L,a,null)}}Zu(e,r,x,z,M,p,l,!1),Yl(e);return;case"select":re("invalid",e),n=p=r=null;for(l in a)if(a.hasOwnProperty(l)&&(x=a[l],x!=null))switch(l){case"value":r=x;break;case"defaultValue":p=x;break;case"multiple":n=x;default:ye(e,t,l,x,a,null)}t=r,a=p,e.multiple=!!n,t!=null?Cn(e,!!n,t,!1):a!=null&&Cn(e,!!n,a,!0);return;case"textarea":re("invalid",e),r=l=n=null;for(p in a)if(a.hasOwnProperty(p)&&(x=a[p],x!=null))switch(p){case"value":n=x;break;case"defaultValue":l=x;break;case"children":r=x;break;case"dangerouslySetInnerHTML":if(x!=null)throw Error(c(91));break;default:ye(e,t,p,x,a,null)}Ju(e,n,l,r),Yl(e);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(n=a[z],n!=null))switch(z){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ye(e,t,z,n,a,null)}return;case"dialog":re("beforetoggle",e),re("toggle",e),re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(n=0;n<sl.length;n++)re(sl[n],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(M in a)if(a.hasOwnProperty(M)&&(n=a[M],n!=null))switch(M){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ye(e,t,M,n,a,null)}return;default:if(Do(t)){for(L in a)a.hasOwnProperty(L)&&(n=a[L],n!==void 0&&mc(e,t,L,n,a,void 0));return}}for(x in a)a.hasOwnProperty(x)&&(n=a[x],n!=null&&ye(e,t,x,n,a,null))}function gg(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,p=null,x=null,z=null,M=null,L=null;for($ in a){var Y=a[$];if(a.hasOwnProperty($)&&Y!=null)switch($){case"checked":break;case"value":break;case"defaultValue":z=Y;default:n.hasOwnProperty($)||ye(e,t,$,null,n,Y)}}for(var C in n){var $=n[C];if(Y=a[C],n.hasOwnProperty(C)&&($!=null||Y!=null))switch(C){case"type":r=$;break;case"name":l=$;break;case"checked":M=$;break;case"defaultChecked":L=$;break;case"value":p=$;break;case"defaultValue":x=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(c(137,t));break;default:$!==Y&&ye(e,t,C,$,n,Y)}}Ro(e,p,x,z,M,L,r,l);return;case"select":$=p=x=C=null;for(r in a)if(z=a[r],a.hasOwnProperty(r)&&z!=null)switch(r){case"value":break;case"multiple":$=z;default:n.hasOwnProperty(r)||ye(e,t,r,null,n,z)}for(l in n)if(r=n[l],z=a[l],n.hasOwnProperty(l)&&(r!=null||z!=null))switch(l){case"value":C=r;break;case"defaultValue":x=r;break;case"multiple":p=r;default:r!==z&&ye(e,t,l,r,n,z)}t=x,a=p,n=$,C!=null?Cn(e,!!a,C,!1):!!n!=!!a&&(t!=null?Cn(e,!!a,t,!0):Cn(e,!!a,a?[]:"",!1));return;case"textarea":$=C=null;for(x in a)if(l=a[x],a.hasOwnProperty(x)&&l!=null&&!n.hasOwnProperty(x))switch(x){case"value":break;case"children":break;default:ye(e,t,x,null,n,l)}for(p in n)if(l=n[p],r=a[p],n.hasOwnProperty(p)&&(l!=null||r!=null))switch(p){case"value":C=l;break;case"defaultValue":$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(c(91));break;default:l!==r&&ye(e,t,p,l,n,r)}Ku(e,C,$);return;case"option":for(var I in a)if(C=a[I],a.hasOwnProperty(I)&&C!=null&&!n.hasOwnProperty(I))switch(I){case"selected":e.selected=!1;break;default:ye(e,t,I,null,n,C)}for(z in n)if(C=n[z],$=a[z],n.hasOwnProperty(z)&&C!==$&&(C!=null||$!=null))switch(z){case"selected":e.selected=C&&typeof C!="function"&&typeof C!="symbol";break;default:ye(e,t,z,C,n,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var W in a)C=a[W],a.hasOwnProperty(W)&&C!=null&&!n.hasOwnProperty(W)&&ye(e,t,W,null,n,C);for(M in n)if(C=n[M],$=a[M],n.hasOwnProperty(M)&&C!==$&&(C!=null||$!=null))switch(M){case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(c(137,t));break;default:ye(e,t,M,C,n,$)}return;default:if(Do(t)){for(var ve in a)C=a[ve],a.hasOwnProperty(ve)&&C!==void 0&&!n.hasOwnProperty(ve)&&mc(e,t,ve,void 0,n,C);for(L in n)C=n[L],$=a[L],!n.hasOwnProperty(L)||C===$||C===void 0&&$===void 0||mc(e,t,L,C,n,$);return}}for(var A in a)C=a[A],a.hasOwnProperty(A)&&C!=null&&!n.hasOwnProperty(A)&&ye(e,t,A,null,n,C);for(Y in n)C=n[Y],$=a[Y],!n.hasOwnProperty(Y)||C===$||C==null&&$==null||ye(e,t,Y,C,n,$)}var xc=null,gc=null;function Ur(e){return e.nodeType===9?e:e.ownerDocument}function Wp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function bc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var yc=null;function bg(){var e=window.event;return e&&e.type==="popstate"?e===yc?!1:(yc=e,!0):(yc=null,!1)}var Ip=typeof setTimeout=="function"?setTimeout:void 0,yg=typeof clearTimeout=="function"?clearTimeout:void 0,eh=typeof Promise=="function"?Promise:void 0,vg=typeof queueMicrotask=="function"?queueMicrotask:typeof eh<"u"?function(e){return eh.resolve(null).then(e).catch(wg)}:Ip;function wg(e){setTimeout(function(){throw e})}function Ba(e){return e==="head"}function th(e,t){var a=t,n=0,l=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(0<n&&8>n){a=n;var p=e.ownerDocument;if(a&1&&ul(p.documentElement),a&2&&ul(p.body),a&4)for(a=p.head,ul(a),p=a.firstChild;p;){var x=p.nextSibling,z=p.nodeName;p[ji]||z==="SCRIPT"||z==="STYLE"||z==="LINK"&&p.rel.toLowerCase()==="stylesheet"||a.removeChild(p),p=x}}if(l===0){e.removeChild(r),bl(t);return}l--}else a==="$"||a==="$?"||a==="$!"?l++:n=a.charCodeAt(0)-48;else n=0;a=r}while(a);bl(t)}function vc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":vc(a),jo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Sg(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[ji])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function zg(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ot(e.nextSibling),e===null))return null;return e}function wc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Eg(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Sc=null;function ah(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function nh(e,t,a){switch(t=Ur(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function ul(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);jo(e)}var Tt=new Map,ih=new Set;function _r(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ca=G.d;G.d={f:jg,r:kg,D:Tg,C:Ag,L:Rg,m:Mg,X:Cg,S:Dg,M:Og};function jg(){var e=ca.f(),t=Ar();return e||t}function kg(e){var t=An(e);t!==null&&t.tag===5&&t.type==="form"?Ef(t):ca.r(e)}var si=typeof document>"u"?null:document;function lh(e,t,a){var n=si;if(n&&typeof t=="string"&&t){var l=vt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),ih.has(l)||(ih.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),Pe(t,"link",e),Xe(t),n.head.appendChild(t)))}}function Tg(e){ca.D(e),lh("dns-prefetch",e,null)}function Ag(e,t){ca.C(e,t),lh("preconnect",e,t)}function Rg(e,t,a){ca.L(e,t,a);var n=si;if(n&&e&&t){var l='link[rel="preload"][as="'+vt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+vt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+vt(a.imageSizes)+'"]')):l+='[href="'+vt(e)+'"]';var r=l;switch(t){case"style":r=ci(e);break;case"script":r=ui(e)}Tt.has(r)||(e=v({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Tt.set(r,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(dl(r))||t==="script"&&n.querySelector(fl(r))||(t=n.createElement("link"),Pe(t,"link",e),Xe(t),n.head.appendChild(t)))}}function Mg(e,t){ca.m(e,t);var a=si;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+vt(n)+'"][href="'+vt(e)+'"]',r=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=ui(e)}if(!Tt.has(r)&&(e=v({rel:"modulepreload",href:e},t),Tt.set(r,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(r)))return}n=a.createElement("link"),Pe(n,"link",e),Xe(n),a.head.appendChild(n)}}}function Dg(e,t,a){ca.S(e,t,a);var n=si;if(n&&e){var l=Rn(n).hoistableStyles,r=ci(e);t=t||"default";var p=l.get(r);if(!p){var x={loading:0,preload:null};if(p=n.querySelector(dl(r)))x.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Tt.get(r))&&zc(e,a);var z=p=n.createElement("link");Xe(z),Pe(z,"link",e),z._p=new Promise(function(M,L){z.onload=M,z.onerror=L}),z.addEventListener("load",function(){x.loading|=1}),z.addEventListener("error",function(){x.loading|=2}),x.loading|=4,Br(p,t,n)}p={type:"stylesheet",instance:p,count:1,state:x},l.set(r,p)}}}function Cg(e,t){ca.X(e,t);var a=si;if(a&&e){var n=Rn(a).hoistableScripts,l=ui(e),r=n.get(l);r||(r=a.querySelector(fl(l)),r||(e=v({src:e,async:!0},t),(t=Tt.get(l))&&Ec(e,t),r=a.createElement("script"),Xe(r),Pe(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(l,r))}}function Og(e,t){ca.M(e,t);var a=si;if(a&&e){var n=Rn(a).hoistableScripts,l=ui(e),r=n.get(l);r||(r=a.querySelector(fl(l)),r||(e=v({src:e,async:!0,type:"module"},t),(t=Tt.get(l))&&Ec(e,t),r=a.createElement("script"),Xe(r),Pe(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(l,r))}}function rh(e,t,a,n){var l=(l=bt.current)?_r(l):null;if(!l)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=ci(a.href),a=Rn(l).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ci(a.href);var r=Rn(l).hoistableStyles,p=r.get(e);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,p),(r=l.querySelector(dl(e)))&&!r._p&&(p.instance=r,p.state.loading=5),Tt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Tt.set(e,a),r||Ng(l,e,a,p.state))),t&&n===null)throw Error(c(528,""));return p}if(t&&n!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=ui(a),a=Rn(l).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function ci(e){return'href="'+vt(e)+'"'}function dl(e){return'link[rel="stylesheet"]['+e+"]"}function oh(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function Ng(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Pe(t,"link",a),Xe(t),e.head.appendChild(t))}function ui(e){return'[src="'+vt(e)+'"]'}function fl(e){return"script[async]"+e}function sh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+vt(a.href)+'"]');if(n)return t.instance=n,Xe(n),n;var l=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Xe(n),Pe(n,"style",l),Br(n,a.precedence,e),t.instance=n;case"stylesheet":l=ci(a.href);var r=e.querySelector(dl(l));if(r)return t.state.loading|=4,t.instance=r,Xe(r),r;n=oh(a),(l=Tt.get(l))&&zc(n,l),r=(e.ownerDocument||e).createElement("link"),Xe(r);var p=r;return p._p=new Promise(function(x,z){p.onload=x,p.onerror=z}),Pe(r,"link",n),t.state.loading|=4,Br(r,a.precedence,e),t.instance=r;case"script":return r=ui(a.src),(l=e.querySelector(fl(r)))?(t.instance=l,Xe(l),l):(n=a,(l=Tt.get(r))&&(n=v({},a),Ec(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),Xe(l),Pe(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Br(n,a.precedence,e));return t.instance}function Br(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,r=l,p=0;p<n.length;p++){var x=n[p];if(x.dataset.precedence===t)r=x;else if(r!==l)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function zc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ec(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Lr=null;function ch(e,t,a){if(Lr===null){var n=new Map,l=Lr=new Map;l.set(a,n)}else l=Lr,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var r=a[l];if(!(r[ji]||r[We]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var p=r.getAttribute(t)||"";p=e+p;var x=n.get(p);x?x.push(r):n.set(p,[r])}}return n}function uh(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function $g(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function dh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var pl=null;function Ug(){}function _g(e,t,a){if(pl===null)throw Error(c(475));var n=pl;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=ci(a.href),r=e.querySelector(dl(l));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Hr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,Xe(r);return}r=e.ownerDocument||e,a=oh(a),(l=Tt.get(l))&&zc(a,l),r=r.createElement("link"),Xe(r);var p=r;p._p=new Promise(function(x,z){p.onload=x,p.onerror=z}),Pe(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=Hr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}function Bg(){if(pl===null)throw Error(c(475));var e=pl;return e.stylesheets&&e.count===0&&jc(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&jc(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function Hr(){if(this.count--,this.count===0){if(this.stylesheets)jc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yr=null;function jc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yr=new Map,t.forEach(Lg,e),Yr=null,Hr.call(e))}function Lg(e,t){if(!(t.state.loading&4)){var a=Yr.get(e);if(a)var n=a.get(null);else{a=new Map,Yr.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var p=l[r];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),n=p)}n&&a.set(null,n)}l=t.instance,p=l.getAttribute("data-precedence"),r=a.get(p)||n,r===n&&a.set(null,l),a.set(p,l),this.count++,n=Hr.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),r?r.parentNode.insertBefore(l,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var hl={$$typeof:B,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function Hg(e,t,a,n,l,r,p,x){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=wo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wo(0),this.hiddenUpdates=wo(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=x,this.incompleteTransitions=new Map}function fh(e,t,a,n,l,r,p,x,z,M,L,Y){return e=new Hg(e,t,a,p,x,z,M,Y),t=1,r===!0&&(t|=24),r=ut(3,null,null,t),e.current=r,r.stateNode=e,t=rs(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},us(r),e}function ph(e){return e?(e=Yn,e):Yn}function hh(e,t,a,n,l,r){l=ph(l),n.context===null?n.context=l:n.pendingContext=l,n=ja(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=ka(e,n,t),a!==null&&(mt(a,e,t),Xi(a,e,t))}function mh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function kc(e,t){mh(e,t),(e=e.alternate)&&mh(e,t)}function xh(e){if(e.tag===13){var t=Hn(e,67108864);t!==null&&mt(t,e,67108864),kc(e,67108864)}}var qr=!0;function Yg(e,t,a,n){var l=N.T;N.T=null;var r=G.p;try{G.p=2,Tc(e,t,a,n)}finally{G.p=r,N.T=l}}function qg(e,t,a,n){var l=N.T;N.T=null;var r=G.p;try{G.p=8,Tc(e,t,a,n)}finally{G.p=r,N.T=l}}function Tc(e,t,a,n){if(qr){var l=Ac(n);if(l===null)hc(e,t,n,Gr,a),bh(e,n);else if(Xg(l,e,t,a,n))n.stopPropagation();else if(bh(e,n),t&4&&-1<Gg.indexOf(e)){for(;l!==null;){var r=An(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var p=Fa(r.pendingLanes);if(p!==0){var x=r;for(x.pendingLanes|=2,x.entangledLanes|=2;p;){var z=1<<31-st(p);x.entanglements[1]|=z,p&=~z}Gt(r),(xe&6)===0&&(kr=Le()+500,ol(0))}}break;case 13:x=Hn(r,2),x!==null&&mt(x,r,2),Ar(),kc(r,2)}if(r=Ac(n),r===null&&hc(e,t,n,Gr,a),r===l)break;l=r}l!==null&&n.stopPropagation()}else hc(e,t,n,null,a)}}function Ac(e){return e=Oo(e),Rc(e)}var Gr=null;function Rc(e){if(Gr=null,e=Tn(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Gr=e,null}function gh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch($l()){case Wa:return 2;case wi:return 8;case Kt:case yo:return 32;case Si:return 268435456;default:return 32}default:return 32}}var Mc=!1,La=null,Ha=null,Ya=null,ml=new Map,xl=new Map,qa=[],Gg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bh(e,t){switch(e){case"focusin":case"focusout":La=null;break;case"dragenter":case"dragleave":Ha=null;break;case"mouseover":case"mouseout":Ya=null;break;case"pointerover":case"pointerout":ml.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(t.pointerId)}}function gl(e,t,a,n,l,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[l]},t!==null&&(t=An(t),t!==null&&xh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Xg(e,t,a,n,l){switch(t){case"focusin":return La=gl(La,e,t,a,n,l),!0;case"dragenter":return Ha=gl(Ha,e,t,a,n,l),!0;case"mouseover":return Ya=gl(Ya,e,t,a,n,l),!0;case"pointerover":var r=l.pointerId;return ml.set(r,gl(ml.get(r)||null,e,t,a,n,l)),!0;case"gotpointercapture":return r=l.pointerId,xl.set(r,gl(xl.get(r)||null,e,t,a,n,l)),!0}return!1}function yh(e){var t=Tn(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,_m(e.priority,function(){if(a.tag===13){var n=ht();n=So(n);var l=Hn(a,n);l!==null&&mt(l,a,n),kc(a,n)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ac(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Co=n,a.target.dispatchEvent(n),Co=null}else return t=An(a),t!==null&&xh(t),e.blockedOn=a,!1;t.shift()}return!0}function vh(e,t,a){Xr(e)&&a.delete(t)}function Qg(){Mc=!1,La!==null&&Xr(La)&&(La=null),Ha!==null&&Xr(Ha)&&(Ha=null),Ya!==null&&Xr(Ya)&&(Ya=null),ml.forEach(vh),xl.forEach(vh)}function Qr(e,t){e.blockedOn===t&&(e.blockedOn=null,Mc||(Mc=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Qg)))}var Vr=null;function wh(e){Vr!==e&&(Vr=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Vr===e&&(Vr=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(Rc(n||a)===null)continue;break}var r=An(a);r!==null&&(e.splice(t,3),t-=3,Rs(r,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function bl(e){function t(z){return Qr(z,e)}La!==null&&Qr(La,e),Ha!==null&&Qr(Ha,e),Ya!==null&&Qr(Ya,e),ml.forEach(t),xl.forEach(t);for(var a=0;a<qa.length;a++){var n=qa[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<qa.length&&(a=qa[0],a.blockedOn===null);)yh(a),a.blockedOn===null&&qa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],r=a[n+1],p=l[tt]||null;if(typeof r=="function")p||wh(a);else if(p){var x=null;if(r&&r.hasAttribute("formAction")){if(l=r,p=r[tt]||null)x=p.formAction;else if(Rc(l)!==null)continue}else x=p.action;typeof x=="function"?a[n+1]=x:(a.splice(n,3),n-=3),wh(a)}}}function Dc(e){this._internalRoot=e}Zr.prototype.render=Dc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,n=ht();hh(a,n,e,t,null,null)},Zr.prototype.unmount=Dc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;hh(e.current,2,null,e,null,null),Ar(),t[kn]=null}};function Zr(e){this._internalRoot=e}Zr.prototype.unstable_scheduleHydration=function(e){if(e){var t=_u();e={blockedOn:null,target:e,priority:t};for(var a=0;a<qa.length&&t!==0&&t<qa[a].priority;a++);qa.splice(a,0,e),a===0&&yh(e)}};var Sh=o.version;if(Sh!=="19.1.1")throw Error(c(527,Sh,"19.1.1"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=b(t),e=e!==null?m(e):null,e=e===null?null:e.stateNode,e};var Vg={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kr.isDisabled&&Kr.supportsFiber)try{Bt=Kr.inject(Vg),ot=Kr}catch{}}return wl.createRoot=function(e,t){if(!f(e))throw Error(c(299));var a=!1,n="",l=Bf,r=Lf,p=Hf,x=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(p=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(x=t.unstable_transitionCallbacks)),t=fh(e,1,!1,null,null,a,n,l,r,p,x,null),e[kn]=t.current,pc(e),new Dc(t)},wl.hydrateRoot=function(e,t,a){if(!f(e))throw Error(c(299));var n=!1,l="",r=Bf,p=Lf,x=Hf,z=null,M=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(x=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(z=a.unstable_transitionCallbacks),a.formState!==void 0&&(M=a.formState)),t=fh(e,1,!0,t,a??null,n,l,r,p,x,z,M),t.context=ph(null),a=t.current,n=ht(),n=So(n),l=ja(n),l.callback=null,ka(a,l,n),a=n,t.current.lanes=a,Ei(t,a),Gt(t),e[kn]=t.current,pc(e),new Zr(t)},wl.version="19.1.1",wl}var Mh;function zb(){if(Mh)return Nc.exports;Mh=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch{}}return i(),Nc.exports=Sb(),Nc.exports}var Eb=zb();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Dh="popstate";function jb(i={}){function o(c,f){let{pathname:h,search:g,hash:y}=c.location;return Jc("",{pathname:h,search:g,hash:y},f.state&&f.state.usr||null,f.state&&f.state.key||"default")}function s(c,f){return typeof f=="string"?f:Tl(f)}return Tb(o,s,null,i)}function Re(i,o){if(i===!1||i===null||typeof i>"u")throw new Error(o)}function Ut(i,o){if(!i)try{throw new Error(o)}catch{}}function kb(){return Math.random().toString(36).substring(2,10)}function Ch(i,o){return{usr:i.state,key:i.key,idx:o}}function Jc(i,o,s=null,c){return{pathname:typeof i=="string"?i:i.pathname,search:"",hash:"",...typeof o=="string"?xi(o):o,state:s,key:o&&o.key||c||kb()}}function Tl({pathname:i="/",search:o="",hash:s=""}){return o&&o!=="?"&&(i+=o.charAt(0)==="?"?o:"?"+o),s&&s!=="#"&&(i+=s.charAt(0)==="#"?s:"#"+s),i}function xi(i){let o={};if(i){let s=i.indexOf("#");s>=0&&(o.hash=i.substring(s),i=i.substring(0,s));let c=i.indexOf("?");c>=0&&(o.search=i.substring(c),i=i.substring(0,c)),i&&(o.pathname=i)}return o}function Tb(i,o,s,c={}){let{window:f=document.defaultView,v5Compat:h=!1}=c,g=f.history,y="POP",b=null,m=v();m==null&&(m=0,g.replaceState({...g.state,idx:m},""));function v(){return(g.state||{idx:null}).idx}function S(){y="POP";let D=v(),_=D==null?null:D-m;m=D,b&&b({action:y,location:O.location,delta:_})}function E(D,_){y="PUSH";let U=Jc(O.location,D,_);m=v()+1;let B=Ch(U,m),X=O.createHref(U);try{g.pushState(B,"",X)}catch(V){if(V instanceof DOMException&&V.name==="DataCloneError")throw V;f.location.assign(X)}h&&b&&b({action:y,location:O.location,delta:1})}function k(D,_){y="REPLACE";let U=Jc(O.location,D,_);m=v();let B=Ch(U,m),X=O.createHref(U);g.replaceState(B,"",X),h&&b&&b({action:y,location:O.location,delta:0})}function T(D){return Ab(D)}let O={get action(){return y},get location(){return i(f,g)},listen(D){if(b)throw new Error("A history only accepts one active listener");return f.addEventListener(Dh,S),b=D,()=>{f.removeEventListener(Dh,S),b=null}},createHref(D){return o(f,D)},createURL:T,encodeLocation(D){let _=T(D);return{pathname:_.pathname,search:_.search,hash:_.hash}},push:E,replace:k,go(D){return g.go(D)}};return O}function Ab(i,o=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),Re(s,"No window.location.(origin|href) available to create URL");let c=typeof i=="string"?i:Tl(i);return c=c.replace(/ $/,"%20"),!o&&c.startsWith("//")&&(c=s+c),new URL(c,s)}function m0(i,o,s="/"){return Rb(i,o,s,!1)}function Rb(i,o,s,c){let f=typeof o=="string"?xi(o):o,h=ga(f.pathname||"/",s);if(h==null)return null;let g=x0(i);Mb(g);let y=null;for(let b=0;y==null&&b<g.length;++b){let m=Yb(h);y=Lb(g[b],m,c)}return y}function x0(i,o=[],s=[],c="",f=!1){let h=(g,y,b=f,m)=>{let v={relativePath:m===void 0?g.path||"":m,caseSensitive:g.caseSensitive===!0,childrenIndex:y,route:g};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(c)&&b)return;Re(v.relativePath.startsWith(c),`Absolute route path "${v.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(c.length)}let S=pa([c,v.relativePath]),E=s.concat(v);g.children&&g.children.length>0&&(Re(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${S}".`),x0(g.children,o,E,S,b)),!(g.path==null&&!g.index)&&o.push({path:S,score:_b(S,g.index),routesMeta:E})};return i.forEach((g,y)=>{if(g.path===""||!g.path?.includes("?"))h(g,y);else for(let b of g0(g.path))h(g,y,!0,b)}),o}function g0(i){let o=i.split("/");if(o.length===0)return[];let[s,...c]=o,f=s.endsWith("?"),h=s.replace(/\?$/,"");if(c.length===0)return f?[h,""]:[h];let g=g0(c.join("/")),y=[];return y.push(...g.map(b=>b===""?h:[h,b].join("/"))),f&&y.push(...g),y.map(b=>i.startsWith("/")&&b===""?"/":b)}function Mb(i){i.sort((o,s)=>o.score!==s.score?s.score-o.score:Bb(o.routesMeta.map(c=>c.childrenIndex),s.routesMeta.map(c=>c.childrenIndex)))}var Db=/^:[\w-]+$/,Cb=3,Ob=2,Nb=1,$b=10,Ub=-2,Oh=i=>i==="*";function _b(i,o){let s=i.split("/"),c=s.length;return s.some(Oh)&&(c+=Ub),o&&(c+=Ob),s.filter(f=>!Oh(f)).reduce((f,h)=>f+(Db.test(h)?Cb:h===""?Nb:$b),c)}function Bb(i,o){return i.length===o.length&&i.slice(0,-1).every((c,f)=>c===o[f])?i[i.length-1]-o[o.length-1]:0}function Lb(i,o,s=!1){let{routesMeta:c}=i,f={},h="/",g=[];for(let y=0;y<c.length;++y){let b=c[y],m=y===c.length-1,v=h==="/"?o:o.slice(h.length)||"/",S=io({path:b.relativePath,caseSensitive:b.caseSensitive,end:m},v),E=b.route;if(!S&&m&&s&&!c[c.length-1].route.index&&(S=io({path:b.relativePath,caseSensitive:b.caseSensitive,end:!1},v)),!S)return null;Object.assign(f,S.params),g.push({params:f,pathname:pa([h,S.pathname]),pathnameBase:Qb(pa([h,S.pathnameBase])),route:E}),S.pathnameBase!=="/"&&(h=pa([h,S.pathnameBase]))}return g}function io(i,o){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let[s,c]=Hb(i.path,i.caseSensitive,i.end),f=o.match(s);if(!f)return null;let h=f[0],g=h.replace(/(.)\/+$/,"$1"),y=f.slice(1);return{params:c.reduce((m,{paramName:v,isOptional:S},E)=>{if(v==="*"){let T=y[E]||"";g=h.slice(0,h.length-T.length).replace(/(.)\/+$/,"$1")}const k=y[E];return S&&!k?m[v]=void 0:m[v]=(k||"").replace(/%2F/g,"/"),m},{}),pathname:h,pathnameBase:g,pattern:i}}function Hb(i,o=!1,s=!0){Ut(i==="*"||!i.endsWith("*")||i.endsWith("/*"),`Route path "${i}" will be treated as if it were "${i.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/,"/*")}".`);let c=[],f="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,y,b)=>(c.push({paramName:y,isOptional:b!=null}),b?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return i.endsWith("*")?(c.push({paramName:"*"}),f+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?f+="\\/*$":i!==""&&i!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,o?void 0:"i"),c]}function Yb(i){try{return i.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return Ut(!1,`The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),i}}function ga(i,o){if(o==="/")return i;if(!i.toLowerCase().startsWith(o.toLowerCase()))return null;let s=o.endsWith("/")?o.length-1:o.length,c=i.charAt(s);return c&&c!=="/"?null:i.slice(s)||"/"}function qb(i,o="/"){let{pathname:s,search:c="",hash:f=""}=typeof i=="string"?xi(i):i;return{pathname:s?s.startsWith("/")?s:Gb(s,o):o,search:Vb(c),hash:Zb(f)}}function Gb(i,o){let s=o.replace(/\/+$/,"").split("/");return i.split("/").forEach(f=>{f===".."?s.length>1&&s.pop():f!=="."&&s.push(f)}),s.length>1?s.join("/"):"/"}function _c(i,o,s,c){return`Cannot include a '${i}' character in a manually specified \`to.${o}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Xb(i){return i.filter((o,s)=>s===0||o.route.path&&o.route.path.length>0)}function fu(i){let o=Xb(i);return o.map((s,c)=>c===o.length-1?s.pathname:s.pathnameBase)}function pu(i,o,s,c=!1){let f;typeof i=="string"?f=xi(i):(f={...i},Re(!f.pathname||!f.pathname.includes("?"),_c("?","pathname","search",f)),Re(!f.pathname||!f.pathname.includes("#"),_c("#","pathname","hash",f)),Re(!f.search||!f.search.includes("#"),_c("#","search","hash",f)));let h=i===""||f.pathname==="",g=h?"/":f.pathname,y;if(g==null)y=s;else{let S=o.length-1;if(!c&&g.startsWith("..")){let E=g.split("/");for(;E[0]==="..";)E.shift(),S-=1;f.pathname=E.join("/")}y=S>=0?o[S]:"/"}let b=qb(f,y),m=g&&g!=="/"&&g.endsWith("/"),v=(h||g===".")&&s.endsWith("/");return!b.pathname.endsWith("/")&&(m||v)&&(b.pathname+="/"),b}var pa=i=>i.join("/").replace(/\/\/+/g,"/"),Qb=i=>i.replace(/\/+$/,"").replace(/^\/*/,"/"),Vb=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,Zb=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i;function Kb(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}var b0=["POST","PUT","PATCH","DELETE"];new Set(b0);var Jb=["GET",...b0];new Set(Jb);var gi=w.createContext(null);gi.displayName="DataRouter";var mo=w.createContext(null);mo.displayName="DataRouterState";w.createContext(!1);var y0=w.createContext({isTransitioning:!1});y0.displayName="ViewTransition";var Pb=w.createContext(new Map);Pb.displayName="Fetchers";var Wb=w.createContext(null);Wb.displayName="Await";var _t=w.createContext(null);_t.displayName="Navigation";var Rl=w.createContext(null);Rl.displayName="Location";var Zt=w.createContext({outlet:null,matches:[],isDataRoute:!1});Zt.displayName="Route";var hu=w.createContext(null);hu.displayName="RouteError";function Fb(i,{relative:o}={}){Re(bi(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:c}=w.useContext(_t),{hash:f,pathname:h,search:g}=Ml(i,{relative:o}),y=h;return s!=="/"&&(y=h==="/"?s:pa([s,h])),c.createHref({pathname:y,search:g,hash:f})}function bi(){return w.useContext(Rl)!=null}function Va(){return Re(bi(),"useLocation() may be used only in the context of a <Router> component."),w.useContext(Rl).location}var v0="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function w0(i){w.useContext(_t).static||w.useLayoutEffect(i)}function S0(){let{isDataRoute:i}=w.useContext(Zt);return i?d1():Ib()}function Ib(){Re(bi(),"useNavigate() may be used only in the context of a <Router> component.");let i=w.useContext(gi),{basename:o,navigator:s}=w.useContext(_t),{matches:c}=w.useContext(Zt),{pathname:f}=Va(),h=JSON.stringify(fu(c)),g=w.useRef(!1);return w0(()=>{g.current=!0}),w.useCallback((b,m={})=>{if(Ut(g.current,v0),!g.current)return;if(typeof b=="number"){s.go(b);return}let v=pu(b,JSON.parse(h),f,m.relative==="path");i==null&&o!=="/"&&(v.pathname=v.pathname==="/"?o:pa([o,v.pathname])),(m.replace?s.replace:s.push)(v,m.state,m)},[o,s,h,f,i])}w.createContext(null);function Ml(i,{relative:o}={}){let{matches:s}=w.useContext(Zt),{pathname:c}=Va(),f=JSON.stringify(fu(s));return w.useMemo(()=>pu(i,JSON.parse(f),c,o==="path"),[i,f,c,o])}function e1(i,o){return z0(i,o)}function z0(i,o,s,c,f){Re(bi(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=w.useContext(_t),{matches:g}=w.useContext(Zt),y=g[g.length-1],b=y?y.params:{},m=y?y.pathname:"/",v=y?y.pathnameBase:"/",S=y&&y.route;{let U=S&&S.path||"";E0(m,!S||U.endsWith("*")||U.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${U}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${U}"> to <Route path="${U==="/"?"*":`${U}/*`}">.`)}let E=Va(),k;if(o){let U=typeof o=="string"?xi(o):o;Re(v==="/"||U.pathname?.startsWith(v),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${v}" but pathname "${U.pathname}" was given in the \`location\` prop.`),k=U}else k=E;let T=k.pathname||"/",O=T;if(v!=="/"){let U=v.replace(/^\//,"").split("/");O="/"+T.replace(/^\//,"").split("/").slice(U.length).join("/")}let D=m0(i,{pathname:O});Ut(S||D!=null,`No routes matched location "${k.pathname}${k.search}${k.hash}" `),Ut(D==null||D[D.length-1].route.element!==void 0||D[D.length-1].route.Component!==void 0||D[D.length-1].route.lazy!==void 0,`Matched leaf route at location "${k.pathname}${k.search}${k.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=l1(D&&D.map(U=>Object.assign({},U,{params:Object.assign({},b,U.params),pathname:pa([v,h.encodeLocation?h.encodeLocation(U.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:U.pathname]),pathnameBase:U.pathnameBase==="/"?v:pa([v,h.encodeLocation?h.encodeLocation(U.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:U.pathnameBase])})),g,s,c,f);return o&&_?w.createElement(Rl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...k},navigationType:"POP"}},_):_}function t1(){let i=u1(),o=Kb(i)?`${i.status} ${i.statusText}`:i instanceof Error?i.message:JSON.stringify(i),s=i instanceof Error?i.stack:null,c="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:c},h={padding:"2px 4px",backgroundColor:c},g=null;return g=w.createElement(w.Fragment,null,w.createElement("p",null,"💿 Hey developer 👋"),w.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",w.createElement("code",{style:h},"ErrorBoundary")," or"," ",w.createElement("code",{style:h},"errorElement")," prop on your route.")),w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},o),s?w.createElement("pre",{style:f},s):null,g)}var a1=w.createElement(t1,null),n1=class extends w.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,o){return o.location!==i.location||o.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:o.error,location:o.location,revalidation:i.revalidation||o.revalidation}}componentDidCatch(i,o){this.props.unstable_onError&&this.props.unstable_onError(i,o)}render(){return this.state.error!==void 0?w.createElement(Zt.Provider,{value:this.props.routeContext},w.createElement(hu.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function i1({routeContext:i,match:o,children:s}){let c=w.useContext(gi);return c&&c.static&&c.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=o.route.id),w.createElement(Zt.Provider,{value:i},s)}function l1(i,o=[],s=null,c=null,f=null){if(i==null){if(!s)return null;if(s.errors)i=s.matches;else if(o.length===0&&!s.initialized&&s.matches.length>0)i=s.matches;else return null}let h=i,g=s?.errors;if(g!=null){let m=h.findIndex(v=>v.route.id&&g?.[v.route.id]!==void 0);Re(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(g).join(",")}`),h=h.slice(0,Math.min(h.length,m+1))}let y=!1,b=-1;if(s)for(let m=0;m<h.length;m++){let v=h[m];if((v.route.HydrateFallback||v.route.hydrateFallbackElement)&&(b=m),v.route.id){let{loaderData:S,errors:E}=s,k=v.route.loader&&!S.hasOwnProperty(v.route.id)&&(!E||E[v.route.id]===void 0);if(v.route.lazy||k){y=!0,b>=0?h=h.slice(0,b+1):h=[h[0]];break}}}return h.reduceRight((m,v,S)=>{let E,k=!1,T=null,O=null;s&&(E=g&&v.route.id?g[v.route.id]:void 0,T=v.route.errorElement||a1,y&&(b<0&&S===0?(E0("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),k=!0,O=null):b===S&&(k=!0,O=v.route.hydrateFallbackElement||null)));let D=o.concat(h.slice(0,S+1)),_=()=>{let U;return E?U=T:k?U=O:v.route.Component?U=w.createElement(v.route.Component,null):v.route.element?U=v.route.element:U=m,w.createElement(i1,{match:v,routeContext:{outlet:m,matches:D,isDataRoute:s!=null},children:U})};return s&&(v.route.ErrorBoundary||v.route.errorElement||S===0)?w.createElement(n1,{location:s.location,revalidation:s.revalidation,component:T,error:E,children:_(),routeContext:{outlet:null,matches:D,isDataRoute:!0},unstable_onError:c}):_()},null)}function mu(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function r1(i){let o=w.useContext(gi);return Re(o,mu(i)),o}function o1(i){let o=w.useContext(mo);return Re(o,mu(i)),o}function s1(i){let o=w.useContext(Zt);return Re(o,mu(i)),o}function xu(i){let o=s1(i),s=o.matches[o.matches.length-1];return Re(s.route.id,`${i} can only be used on routes that contain a unique "id"`),s.route.id}function c1(){return xu("useRouteId")}function u1(){let i=w.useContext(hu),o=o1("useRouteError"),s=xu("useRouteError");return i!==void 0?i:o.errors?.[s]}function d1(){let{router:i}=r1("useNavigate"),o=xu("useNavigate"),s=w.useRef(!1);return w0(()=>{s.current=!0}),w.useCallback(async(f,h={})=>{Ut(s.current,v0),s.current&&(typeof f=="number"?i.navigate(f):await i.navigate(f,{fromRouteId:o,...h}))},[i,o])}var Nh={};function E0(i,o,s){!o&&!Nh[i]&&(Nh[i]=!0,Ut(!1,s))}w.memo(f1);function f1({routes:i,future:o,state:s,unstable_onError:c}){return z0(i,void 0,s,c,o)}function p1({to:i,replace:o,state:s,relative:c}){Re(bi(),"<Navigate> may be used only in the context of a <Router> component.");let{static:f}=w.useContext(_t);Ut(!f,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:h}=w.useContext(Zt),{pathname:g}=Va(),y=S0(),b=pu(i,fu(h),g,c==="path"),m=JSON.stringify(b);return w.useEffect(()=>{y(JSON.parse(m),{replace:o,state:s,relative:c})},[y,m,c,o,s]),null}function Pc(i){Re(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function h1({basename:i="/",children:o=null,location:s,navigationType:c="POP",navigator:f,static:h=!1}){Re(!bi(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let g=i.replace(/^\/*/,"/"),y=w.useMemo(()=>({basename:g,navigator:f,static:h,future:{}}),[g,f,h]);typeof s=="string"&&(s=xi(s));let{pathname:b="/",search:m="",hash:v="",state:S=null,key:E="default"}=s,k=w.useMemo(()=>{let T=ga(b,g);return T==null?null:{location:{pathname:T,search:m,hash:v,state:S,key:E},navigationType:c}},[g,b,m,v,S,E,c]);return Ut(k!=null,`<Router basename="${g}"> is not able to match the URL "${b}${m}${v}" because it does not start with the basename, so the <Router> won't render anything.`),k==null?null:w.createElement(_t.Provider,{value:y},w.createElement(Rl.Provider,{children:o,value:k}))}function m1({children:i,location:o}){return e1(Wc(i),o)}function Wc(i,o=[]){let s=[];return w.Children.forEach(i,(c,f)=>{if(!w.isValidElement(c))return;let h=[...o,f];if(c.type===w.Fragment){s.push.apply(s,Wc(c.props.children,h));return}Re(c.type===Pc,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Re(!c.props.index||!c.props.children,"An index route cannot have child routes.");let g={id:c.props.id||h.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(g.children=Wc(c.props.children,h)),s.push(g)}),s}var Ir="get",eo="application/x-www-form-urlencoded";function xo(i){return i!=null&&typeof i.tagName=="string"}function x1(i){return xo(i)&&i.tagName.toLowerCase()==="button"}function g1(i){return xo(i)&&i.tagName.toLowerCase()==="form"}function b1(i){return xo(i)&&i.tagName.toLowerCase()==="input"}function y1(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function v1(i,o){return i.button===0&&(!o||o==="_self")&&!y1(i)}var Jr=null;function w1(){if(Jr===null)try{new FormData(document.createElement("form"),0),Jr=!1}catch{Jr=!0}return Jr}var S1=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Bc(i){return i!=null&&!S1.has(i)?(Ut(!1,`"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${eo}"`),null):i}function z1(i,o){let s,c,f,h,g;if(g1(i)){let y=i.getAttribute("action");c=y?ga(y,o):null,s=i.getAttribute("method")||Ir,f=Bc(i.getAttribute("enctype"))||eo,h=new FormData(i)}else if(x1(i)||b1(i)&&(i.type==="submit"||i.type==="image")){let y=i.form;if(y==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let b=i.getAttribute("formaction")||y.getAttribute("action");if(c=b?ga(b,o):null,s=i.getAttribute("formmethod")||y.getAttribute("method")||Ir,f=Bc(i.getAttribute("formenctype"))||Bc(y.getAttribute("enctype"))||eo,h=new FormData(y,i),!w1()){let{name:m,type:v,value:S}=i;if(v==="image"){let E=m?`${m}.`:"";h.append(`${E}x`,"0"),h.append(`${E}y`,"0")}else m&&h.append(m,S)}}else{if(xo(i))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Ir,c=null,f=eo,g=i}return h&&f==="text/plain"&&(g=h,h=void 0),{action:c,method:s.toLowerCase(),encType:f,formData:h,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function gu(i,o){if(i===!1||i===null||typeof i>"u")throw new Error(o)}function E1(i,o,s){let c=typeof i=="string"?new URL(i,typeof window>"u"?"server://singlefetch/":window.location.origin):i;return c.pathname==="/"?c.pathname=`_root.${s}`:o&&ga(c.pathname,o)==="/"?c.pathname=`${o.replace(/\/$/,"")}/_root.${s}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${s}`,c}async function j1(i,o){if(i.id in o)return o[i.id];try{let s=await import(i.module);return o[i.id]=s,s}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function k1(i){return i==null?!1:i.href==null?i.rel==="preload"&&typeof i.imageSrcSet=="string"&&typeof i.imageSizes=="string":typeof i.rel=="string"&&typeof i.href=="string"}async function T1(i,o,s){let c=await Promise.all(i.map(async f=>{let h=o.routes[f.route.id];if(h){let g=await j1(h,s);return g.links?g.links():[]}return[]}));return D1(c.flat(1).filter(k1).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?{...f,rel:"prefetch",as:"style"}:{...f,rel:"prefetch"}))}function $h(i,o,s,c,f,h){let g=(b,m)=>s[m]?b.route.id!==s[m].route.id:!0,y=(b,m)=>s[m].pathname!==b.pathname||s[m].route.path?.endsWith("*")&&s[m].params["*"]!==b.params["*"];return h==="assets"?o.filter((b,m)=>g(b,m)||y(b,m)):h==="data"?o.filter((b,m)=>{let v=c.routes[b.route.id];if(!v||!v.hasLoader)return!1;if(g(b,m)||y(b,m))return!0;if(b.route.shouldRevalidate){let S=b.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(i,window.origin),nextParams:b.params,defaultShouldRevalidate:!0});if(typeof S=="boolean")return S}return!0}):[]}function A1(i,o,{includeHydrateFallback:s}={}){return R1(i.map(c=>{let f=o.routes[c.route.id];if(!f)return[];let h=[f.module];return f.clientActionModule&&(h=h.concat(f.clientActionModule)),f.clientLoaderModule&&(h=h.concat(f.clientLoaderModule)),s&&f.hydrateFallbackModule&&(h=h.concat(f.hydrateFallbackModule)),f.imports&&(h=h.concat(f.imports)),h}).flat(1))}function R1(i){return[...new Set(i)]}function M1(i){let o={},s=Object.keys(i).sort();for(let c of s)o[c]=i[c];return o}function D1(i,o){let s=new Set;return new Set(o),i.reduce((c,f)=>{let h=JSON.stringify(M1(f));return s.has(h)||(s.add(h),c.push({key:h,link:f})),c},[])}function j0(){let i=w.useContext(gi);return gu(i,"You must render this element inside a <DataRouterContext.Provider> element"),i}function C1(){let i=w.useContext(mo);return gu(i,"You must render this element inside a <DataRouterStateContext.Provider> element"),i}var bu=w.createContext(void 0);bu.displayName="FrameworkContext";function k0(){let i=w.useContext(bu);return gu(i,"You must render this element inside a <HydratedRouter> element"),i}function O1(i,o){let s=w.useContext(bu),[c,f]=w.useState(!1),[h,g]=w.useState(!1),{onFocus:y,onBlur:b,onMouseEnter:m,onMouseLeave:v,onTouchStart:S}=o,E=w.useRef(null);w.useEffect(()=>{if(i==="render"&&g(!0),i==="viewport"){let O=_=>{_.forEach(U=>{g(U.isIntersecting)})},D=new IntersectionObserver(O,{threshold:.5});return E.current&&D.observe(E.current),()=>{D.disconnect()}}},[i]),w.useEffect(()=>{if(c){let O=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout(O)}}},[c]);let k=()=>{f(!0)},T=()=>{f(!1),g(!1)};return s?i!=="intent"?[h,E,{}]:[h,E,{onFocus:Sl(y,k),onBlur:Sl(b,T),onMouseEnter:Sl(m,k),onMouseLeave:Sl(v,T),onTouchStart:Sl(S,k)}]:[!1,E,{}]}function Sl(i,o){return s=>{i&&i(s),s.defaultPrevented||o(s)}}function N1({page:i,...o}){let{router:s}=j0(),c=w.useMemo(()=>m0(s.routes,i,s.basename),[s.routes,i,s.basename]);return c?w.createElement(U1,{page:i,matches:c,...o}):null}function $1(i){let{manifest:o,routeModules:s}=k0(),[c,f]=w.useState([]);return w.useEffect(()=>{let h=!1;return T1(i,o,s).then(g=>{h||f(g)}),()=>{h=!0}},[i,o,s]),c}function U1({page:i,matches:o,...s}){let c=Va(),{manifest:f,routeModules:h}=k0(),{basename:g}=j0(),{loaderData:y,matches:b}=C1(),m=w.useMemo(()=>$h(i,o,b,f,c,"data"),[i,o,b,f,c]),v=w.useMemo(()=>$h(i,o,b,f,c,"assets"),[i,o,b,f,c]),S=w.useMemo(()=>{if(i===c.pathname+c.search+c.hash)return[];let T=new Set,O=!1;if(o.forEach(_=>{let U=f.routes[_.route.id];!U||!U.hasLoader||(!m.some(B=>B.route.id===_.route.id)&&_.route.id in y&&h[_.route.id]?.shouldRevalidate||U.hasClientLoader?O=!0:T.add(_.route.id))}),T.size===0)return[];let D=E1(i,g,"data");return O&&T.size>0&&D.searchParams.set("_routes",o.filter(_=>T.has(_.route.id)).map(_=>_.route.id).join(",")),[D.pathname+D.search]},[g,y,c,f,m,o,i,h]),E=w.useMemo(()=>A1(v,f),[v,f]),k=$1(v);return w.createElement(w.Fragment,null,S.map(T=>w.createElement("link",{key:T,rel:"prefetch",as:"fetch",href:T,...s})),E.map(T=>w.createElement("link",{key:T,rel:"modulepreload",href:T,...s})),k.map(({key:T,link:O})=>w.createElement("link",{key:T,nonce:s.nonce,...O})))}function _1(...i){return o=>{i.forEach(s=>{typeof s=="function"?s(o):s!=null&&(s.current=o)})}}var T0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{T0&&(window.__reactRouterVersion="7.9.4")}catch{}function B1({basename:i,children:o,window:s}){let c=w.useRef();c.current==null&&(c.current=jb({window:s,v5Compat:!0}));let f=c.current,[h,g]=w.useState({action:f.action,location:f.location}),y=w.useCallback(b=>{w.startTransition(()=>g(b))},[g]);return w.useLayoutEffect(()=>f.listen(y),[f,y]),w.createElement(h1,{basename:i,children:o,location:h.location,navigationType:h.action,navigator:f})}var A0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,R0=w.forwardRef(function({onClick:o,discover:s="render",prefetch:c="none",relative:f,reloadDocument:h,replace:g,state:y,target:b,to:m,preventScrollReset:v,viewTransition:S,...E},k){let{basename:T}=w.useContext(_t),O=typeof m=="string"&&A0.test(m),D,_=!1;if(typeof m=="string"&&O&&(D=m,T0))try{let te=new URL(window.location.href),me=m.startsWith("//")?new URL(te.protocol+m):new URL(m),de=ga(me.pathname,T);me.origin===te.origin&&de!=null?m=de+me.search+me.hash:_=!0}catch{Ut(!1,`<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let U=Fb(m,{relative:f}),[B,X,V]=O1(c,E),q=q1(m,{replace:g,state:y,target:b,preventScrollReset:v,relative:f,viewTransition:S});function Q(te){o&&o(te),te.defaultPrevented||q(te)}let ee=w.createElement("a",{...E,...V,href:D||U,onClick:_||h?o:Q,ref:_1(k,X),target:b,"data-discover":!O&&s==="render"?"true":void 0});return B&&!O?w.createElement(w.Fragment,null,ee,w.createElement(N1,{page:U})):ee});R0.displayName="Link";var L1=w.forwardRef(function({"aria-current":o="page",caseSensitive:s=!1,className:c="",end:f=!1,style:h,to:g,viewTransition:y,children:b,...m},v){let S=Ml(g,{relative:m.relative}),E=Va(),k=w.useContext(mo),{navigator:T,basename:O}=w.useContext(_t),D=k!=null&&Z1(S)&&y===!0,_=T.encodeLocation?T.encodeLocation(S).pathname:S.pathname,U=E.pathname,B=k&&k.navigation&&k.navigation.location?k.navigation.location.pathname:null;s||(U=U.toLowerCase(),B=B?B.toLowerCase():null,_=_.toLowerCase()),B&&O&&(B=ga(B,O)||B);const X=_!=="/"&&_.endsWith("/")?_.length-1:_.length;let V=U===_||!f&&U.startsWith(_)&&U.charAt(X)==="/",q=B!=null&&(B===_||!f&&B.startsWith(_)&&B.charAt(_.length)==="/"),Q={isActive:V,isPending:q,isTransitioning:D},ee=V?o:void 0,te;typeof c=="function"?te=c(Q):te=[c,V?"active":null,q?"pending":null,D?"transitioning":null].filter(Boolean).join(" ");let me=typeof h=="function"?h(Q):h;return w.createElement(R0,{...m,"aria-current":ee,className:te,ref:v,style:me,to:g,viewTransition:y},typeof b=="function"?b(Q):b)});L1.displayName="NavLink";var H1=w.forwardRef(({discover:i="render",fetcherKey:o,navigate:s,reloadDocument:c,replace:f,state:h,method:g=Ir,action:y,onSubmit:b,relative:m,preventScrollReset:v,viewTransition:S,...E},k)=>{let T=Q1(),O=V1(y,{relative:m}),D=g.toLowerCase()==="get"?"get":"post",_=typeof y=="string"&&A0.test(y),U=B=>{if(b&&b(B),B.defaultPrevented)return;B.preventDefault();let X=B.nativeEvent.submitter,V=X?.getAttribute("formmethod")||g;T(X||B.currentTarget,{fetcherKey:o,method:V,navigate:s,replace:f,state:h,relative:m,preventScrollReset:v,viewTransition:S})};return w.createElement("form",{ref:k,method:D,action:O,onSubmit:c?b:U,...E,"data-discover":!_&&i==="render"?"true":void 0})});H1.displayName="Form";function Y1(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function M0(i){let o=w.useContext(gi);return Re(o,Y1(i)),o}function q1(i,{target:o,replace:s,state:c,preventScrollReset:f,relative:h,viewTransition:g}={}){let y=S0(),b=Va(),m=Ml(i,{relative:h});return w.useCallback(v=>{if(v1(v,o)){v.preventDefault();let S=s!==void 0?s:Tl(b)===Tl(m);y(i,{replace:S,state:c,preventScrollReset:f,relative:h,viewTransition:g})}},[b,y,m,s,c,o,i,f,h,g])}var G1=0,X1=()=>`__${String(++G1)}__`;function Q1(){let{router:i}=M0("useSubmit"),{basename:o}=w.useContext(_t),s=c1();return w.useCallback(async(c,f={})=>{let{action:h,method:g,encType:y,formData:b,body:m}=z1(c,o);if(f.navigate===!1){let v=f.fetcherKey||X1();await i.fetch(v,s,f.action||h,{preventScrollReset:f.preventScrollReset,formData:b,body:m,formMethod:f.method||g,formEncType:f.encType||y,flushSync:f.flushSync})}else await i.navigate(f.action||h,{preventScrollReset:f.preventScrollReset,formData:b,body:m,formMethod:f.method||g,formEncType:f.encType||y,replace:f.replace,state:f.state,fromRouteId:s,flushSync:f.flushSync,viewTransition:f.viewTransition})},[i,o,s])}function V1(i,{relative:o}={}){let{basename:s}=w.useContext(_t),c=w.useContext(Zt);Re(c,"useFormAction must be used inside a RouteContext");let[f]=c.matches.slice(-1),h={...Ml(i||".",{relative:o})},g=Va();if(i==null){h.search=g.search;let y=new URLSearchParams(h.search),b=y.getAll("index");if(b.some(v=>v==="")){y.delete("index"),b.filter(S=>S).forEach(S=>y.append("index",S));let v=y.toString();h.search=v?`?${v}`:""}}return(!i||i===".")&&f.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(h.pathname=h.pathname==="/"?s:pa([s,h.pathname])),Tl(h)}function Z1(i,{relative:o}={}){let s=w.useContext(y0);Re(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=M0("useViewTransitionState"),f=Ml(i,{relative:o});if(!s.isTransitioning)return!1;let h=ga(s.currentLocation.pathname,c)||s.currentLocation.pathname,g=ga(s.nextLocation.pathname,c)||s.nextLocation.pathname;return io(f.pathname,g)!=null||io(f.pathname,h)!=null}var K1=d0();u.div`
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
  stroke: ${i=>i.$isX?"#ff0000":"#ff6b6b"};
  fill: ${i=>i.$isX?"#ff0000":"#ff6b6b"};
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
  stroke: ${no.RING_LINE};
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
  font-size: ${i=>{switch(i.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${i=>i.$color||"#1f2937"};
  line-height: 1.2;
`;const J1=f0.bowType,P1=Kc.find(i=>i.label==="18m")||Kc[1],W1=f0.targetSize,Lc={defaultBowType:J1,defaultDistance:P1,defaultTargetSize:W1},F1=fo.displayName.minLength,pi=fo.displayName.maxLength,I1=fo.displayName.pattern,Pr={displayName:fo.displayName.messages},D0=w.createContext(void 0);function yu(){const i=w.useContext(D0);if(i===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return i}function Uh(i){const o={};if(i.displayName!==void 0){const s=i.displayName.trim();s.length>0?s.length<F1?o.displayName=Pr.displayName.tooShort:s.length>pi?o.displayName=Pr.displayName.tooLong:I1.test(s)||(o.displayName=Pr.displayName.invalid):i.displayName.length>pi&&(o.displayName=Pr.displayName.tooLong)}return o}function Dl(){const{profile:i,isLoading:o,refreshProfile:s}=yu(),[c,f]=w.useState({}),h=w.useCallback(b=>Uh({displayName:b}).displayName||null,[]),g=w.useCallback(async b=>{const m=Uh(b);if(f(m),Object.keys(m).length>0)return!1;try{const v={displayName:b.displayName.trim(),defaultBowType:b.defaultBowType,defaultDistance:b.defaultDistance,defaultTargetSize:b.defaultTargetSize};return await Nt.createOrUpdateProfile(v),await s(),f({}),setTimeout(async()=>{try{const S=await Nt.getProfile();if(S){const E={...S,createdAt:S.createdAt||Date.now(),updatedAt:S.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:E}}))}}catch{}},100),!0}catch{return!1}},[s]),y=w.useCallback(async()=>{try{f({})}catch{}},[]);return{profile:i,isLoading:o,validationErrors:c,hasProfile:i!==null,saveProfile:g,validateDisplayName:h,clearProfile:y}}function vu(){const{profile:i}=Dl();return{defaultBowType:i?.defaultBowType||Lc.defaultBowType,defaultDistance:i?.defaultDistance||Lc.defaultDistance,defaultTargetSize:i?.defaultTargetSize||Lc.defaultTargetSize,profileUpdatedAt:i?.updatedAt||0}}function ua(i){return`/darts/${i.replace(/^\//,"")}`}const _h={compound:{type:"compound",displayName:"Compound",iconPath:ua("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:ua("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:ua("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:ua("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:ua("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:ua("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function C0(i,o){const{defaultBowType:s}=vu(),[c,f]=w.useState(s);w.useEffect(()=>{f(s)},[s]),w.useEffect(()=>{const m=v=>{const S=v.detail.profile;f(S.defaultBowType)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=c,g=Object.values(_h),y=w.useCallback(m=>{f(m)},[o]),b=_h[h];return{selectedBowType:h,selectedBowTypeConfig:b,availableBowTypes:g,selectBowType:y}}const Bh=u.div`
  width: ${i=>i.$size}px;
  height: ${i=>i.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,ey=u.img`
  width: ${i=>i.$size}px;
  height: ${i=>i.$size}px;
  object-fit: contain;
  transition: opacity 0.2s ease;

  &.loading {
    opacity: 0.5;
  }

  &.error {
    opacity: 0.3;
  }
`,ty=u.div`
  width: ${i=>i.$size}px;
  height: ${i=>i.$size}px;
  background: #e5e7eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: ${i=>i.$size*.3}px;
  font-weight: 600;
`,O0=({iconPath:i,alt:o,size:s=24,className:c})=>{const[f,h]=w.useState("loading"),g=()=>{h("loaded")},y=()=>{h("error")},b=o.charAt(0).toUpperCase();return f==="error"?d.jsx(Bh,{$size:s,className:c,children:d.jsx(ty,{$size:s,title:o,children:b})}):d.jsx(Bh,{$size:s,className:c,children:d.jsx(ey,{src:i,alt:o,$size:s,className:f,onLoad:g,onError:y})})},ay=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${i=>i.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,ny=u.div`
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
`,iy=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,ly=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,ry=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,oy=u.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,sy=u.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 12px;
  border-radius: 8px;
  background: ${i=>i.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${i=>i.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${i=>i.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 80px;

  &:hover:not(:disabled) {
    background: ${i=>i.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${i=>i.$isSelected?"#2563eb":"#9ca3af"};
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
`,cy=u.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,uy=u.button`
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
`,dy=({isOpen:i,selectedBowType:o,availableBowTypes:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),g=w.useRef({});w.useEffect(()=>{if(!i)return;const m=S=>{S.key==="Escape"&&f()},v=S=>{h.current&&!h.current.contains(S.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",v),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",v)}},[i,f]),w.useEffect(()=>{if(i){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-bow-type]")?.focus()}},[i,o]);const y=m=>{c(m),f()},b=m=>{const v=m.target;if(!v.closest('[role="radio"]'))return;const S=v.getAttribute("data-bow-type"),E=s.findIndex(O=>O.type===S);if(E===-1)return;const k=window.innerWidth<=768?2:3;let T=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),y(S);return;case"ArrowRight":m.preventDefault(),T=(E+1)%s.length;break;case"ArrowLeft":m.preventDefault(),T=(E-1+s.length)%s.length;break;case"ArrowDown":m.preventDefault(),T=E+k,T>=s.length&&(T=T%k,T>=s.length&&(T=s.length-1));break;case"ArrowUp":m.preventDefault(),T=E-k,T<0&&(T=Math.floor((s.length-1)/k)*k+E%k,T>=s.length&&(T=s.length-1));break;default:return}if(T!==-1){const O=s[T].type;g.current[O]?.focus()}};return i?d.jsx(ay,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:d.jsxs(ny,{ref:h,children:[d.jsxs(iy,{children:[d.jsx(ly,{id:"bow-type-modal-title",children:"Select Bow Type"}),d.jsx(uy,{onClick:f,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),d.jsx(ry,{children:d.jsx(oy,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:b,children:s.map(m=>d.jsxs(sy,{ref:v=>{g.current[m.type]=v},$isSelected:o===m.type,onClick:()=>y(m.type),"data-bow-type":m.type,role:"radio","aria-checked":o===m.type,"aria-label":`Select ${m.displayName} bow`,title:`Select ${m.displayName} bow`,children:[d.jsx(O0,{iconPath:m.iconPath,alt:`${m.displayName} bow icon`,size:32}),d.jsx(cy,{children:m.displayName})]},m.type))})})]})}):null},fy=u.button`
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
`,py=u.div`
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
`,hy=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({className:i,"data-testid":o})=>{const{selectedBowType:s,selectedBowTypeConfig:c,availableBowTypes:f,selectBowType:h}=C0(),[g,y]=w.useState(!1),b=()=>{y(!0)},m=()=>{y(!1)},v=S=>{h(S)};return d.jsxs(hy,{className:i,"data-testid":o,children:[d.jsxs(fy,{onClick:b,"aria-label":`Current bow type: ${c.displayName}. Click to change bow type.`,title:`Current: ${c.displayName} bow`,"data-testid":"bow-type-selector-button",children:[d.jsx(O0,{iconPath:c.iconPath,alt:`${c.displayName} bow`,size:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c.displayName}),d.jsx(py,{"aria-hidden":"true"})]}),d.jsx(dy,{isOpen:g,selectedBowType:s,availableBowTypes:f,onSelect:v,onClose:m})]})});const Lh={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:Fr["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:Fr["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:Fr["122cm"].totalDiameter}};function N0(i,o){const{defaultTargetSize:s}=vu(),[c,f]=w.useState(s);w.useEffect(()=>{f(s)},[s]),w.useEffect(()=>{const m=v=>{const S=v.detail.profile;f(S.defaultTargetSize)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=i?.targetSize??c,g=Object.values(Lh),y=w.useCallback(m=>{f(m),o?.(m)},[o]),b=Lh[h];return{selectedTargetSize:h,selectedTargetConfig:b,availableTargetSizes:g,selectTargetSize:y}}const my=u.div`
  width: ${i=>i.$iconSize}px;
  height: ${i=>i.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,xy=u.div`
  width: ${i=>{const o={"40cm":.5,"80cm":.75,"122cm":1};return i.$iconSize*o[i.$targetSize]}}px;
  height: ${i=>{const o={"40cm":.5,"80cm":.75,"122cm":1};return i.$iconSize*o[i.$targetSize]}}px;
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
`,$0=({size:i,iconSize:o=24,className:s})=>d.jsx(my,{$iconSize:o,className:s,children:d.jsx(xy,{$iconSize:o,$targetSize:i})}),gy=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${i=>i.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,by=u.div`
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
`,yy=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,vy=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,wy=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,Sy=u.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,zy=u.button`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  background: ${i=>i.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${i=>i.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${i=>i.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${i=>i.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${i=>i.$isSelected?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,Ey=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,jy=u.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,ky=u.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,Ty=u.button`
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
`,Ay=({isOpen:i,selectedTargetSize:o,availableTargetSizes:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),g=w.useRef({});w.useEffect(()=>{if(!i)return;const m=S=>{S.key==="Escape"&&f()},v=S=>{h.current&&!h.current.contains(S.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",v),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",v)}},[i,f]),w.useEffect(()=>{if(i){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-target-size]")?.focus()}},[i,o]);const y=m=>{c(m),f()},b=m=>{const v=m.target;if(!v.closest('[role="radio"]'))return;const S=v.getAttribute("data-target-size"),E=s.findIndex(T=>T.size===S);if(E===-1)return;let k=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),y(S);return;case"ArrowDown":m.preventDefault(),k=(E+1)%s.length;break;case"ArrowUp":m.preventDefault(),k=(E-1+s.length)%s.length;break;default:return}if(k!==-1){const T=s[k].size;g.current[T]?.focus()}};return i?d.jsx(gy,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:d.jsxs(by,{ref:h,children:[d.jsxs(yy,{children:[d.jsx(vy,{id:"target-size-modal-title",children:"Select Target Size"}),d.jsx(Ty,{onClick:f,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),d.jsx(wy,{children:d.jsx(Sy,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:b,children:s.map(m=>d.jsxs(zy,{ref:v=>{g.current[m.size]=v},$isSelected:o===m.size,onClick:()=>y(m.size),"data-target-size":m.size,"data-testid":`target-size-option-${m.size}`,role:"radio","aria-checked":o===m.size,"aria-label":`Select ${m.displayName} target size. ${m.description}.`,title:`Select ${m.displayName} target size`,children:[d.jsx($0,{size:m.size,iconSize:40}),d.jsxs(Ey,{children:[d.jsx(jy,{children:m.displayName}),d.jsx(ky,{children:m.description})]})]},m.size))})})]})}):null},Ry=u.button`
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
`,My=u.div`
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
`,Dy=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({currentEnd:i,onSelect:o,className:s,"data-testid":c})=>{const{selectedTargetSize:f,selectedTargetConfig:h,availableTargetSizes:g,selectTargetSize:y}=N0(i,o),[b,m]=w.useState(!1),v=()=>{m(!0)},S=()=>{m(!1)},E=k=>{y(k)};return d.jsxs(Dy,{className:s,"data-testid":c,children:[d.jsxs(Ry,{onClick:v,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${h.displayName}. Click to change target size.`,title:`Current: ${h.displayName} target`,"data-testid":"target-size-selector-button",children:[d.jsx($0,{size:f,iconSize:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:h.displayName}),d.jsx(My,{"aria-hidden":"true"})]}),d.jsx(Ay,{isOpen:b,selectedTargetSize:f,availableTargetSizes:g,onSelect:E,onClose:S})]})});function U0(){const{profilePictureUrl:i,profilePictureMetadata:o,isLoading:s,refreshProfilePicture:c}=yu(),[f,h]=w.useState(null),[g,y]=w.useState(null),b=w.useCallback(async k=>{try{if(k.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(k.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await Nt.uploadProfilePicture(k),await c(),g&&URL.revokeObjectURL(g),h(null),y(null),!0}catch(O){const D=O;if(D.message?.includes("profile")||D.status===404){const _=URL.createObjectURL(k);return h(k),y(_),!0}else throw O}}catch{return!1}},[g,c]),m=w.useCallback(async()=>{try{return await Nt.deleteProfilePicture(),await c(),!0}catch{return!1}},[c]),v=w.useCallback(async()=>{if(!f)return!1;try{return await Nt.uploadProfilePicture(f),g&&URL.revokeObjectURL(g),h(null),y(null),await c(),!0}catch{return!1}},[f,g,c]),S=w.useCallback(()=>{g&&URL.revokeObjectURL(g),h(null),y(null)},[g]),E=g||i;return{profilePictureUrl:E,metadata:o,isLoading:s,hasProfilePicture:E!==null,hasTemporaryImage:f!==null,uploadProfilePicture:b,deleteProfilePicture:m,saveTemporaryImage:v,clearTemporaryImage:S}}const hi=new Map;async function Fc(i,o){try{const s=hi.get(i);if(s)return s;const c=await fetch(i,{headers:{"X-Session-Token":o}});if(!c.ok)return null;const f=await c.blob(),h=URL.createObjectURL(f);return hi.set(i,h),h}catch{return null}}function _0(i){return hi.get(i)}function Ic(i,o){hi.set(i,o)}function Cy(){hi.forEach(i=>URL.revokeObjectURL(i)),hi.clear()}const F4=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:Ic,clearBlobUrlCache:Cy,getCachedBlobUrl:_0,preloadImageToCache:Fc},Symbol.toStringTag,{value:"Module"})),Oy=u.img`
  /* Inherit all styling from parent */
`,wu=u.div`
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
`,Ny=u(wu)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,$y=u(wu)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,Su=({src:i,alt:o,className:s,onError:c,sessionToken:f,style:h,onLoad:g,draggable:y,"data-testid":b})=>{const[m,v]=w.useState(null),[S,E]=w.useState(!1),[k,T]=w.useState(!0),O=w.useRef(null),D=w.useRef("");return w.useEffect(()=>{if(!i){T(!1);return}const _=_0(i);if(_){v(_),E(!1),T(!1),D.current=i;return}return T(!0),E(!1),D.current=i,O.current&&O.current.abort(),O.current=new AbortController,(async()=>{try{const B=f||await Xa();if(!B)throw new Error("No session token available");const X=await fetch(i,{headers:{"X-Session-Token":B},signal:O.current?.signal});if(!X.ok)throw new Error(`HTTP ${X.status}`);const V=await X.blob(),q=URL.createObjectURL(V);Ic(i,q),v(q),E(!1),T(!1)}catch(B){if(B instanceof Error&&B.name==="AbortError")return;try{const X=await fetch(i,{signal:O.current?.signal});if(!X.ok)throw new Error(`HTTP ${X.status}`);const V=await X.blob(),q=URL.createObjectURL(V);Ic(i,q),v(q),E(!1),T(!1)}catch(X){if(X instanceof Error&&X.name==="AbortError")return;Xa().then(V=>{}),E(!0),T(!1),c?.()}}})(),()=>{O.current&&O.current.abort()}},[i,f,c]),k?d.jsx(Ny,{className:s,style:h,children:"Loading image..."}):S?d.jsx($y,{className:s,style:h,children:"Failed to load image"}):m?d.jsx(Oy,{src:m,alt:o,className:s,style:h,onLoad:g,draggable:y,"data-testid":b}):d.jsx(wu,{className:s,children:"No image available"})},Uy=u.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 2px solid ${i=>i.$hasProfile?"#3b82f6":"#e5e7eb"};
  border-radius: 8px;
  background: ${i=>i.$hasProfile?"#dbeafe":"#ffffff"};
  color: ${i=>i.$hasProfile?"#1e40af":"#6b7280"};
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  &:hover:not(:disabled) {
    background: ${i=>i.$hasProfile?"#bfdbfe":"#f3f4f6"};
    border-color: ${i=>i.$hasProfile?"#2563eb":"#9ca3af"};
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
`,_y=u.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,By=u.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,Ly=u(Su)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,Hy=u.svg`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  fill: currentColor;
  opacity: ${i=>i.$hasProfile?1:.7};

  @media (max-width: 768px) {
    width: 10px;
    height: 10px;
    bottom: 1px;
    right: 1px;
  }
`,Yy=w.memo(xa.forwardRef(({onClick:i,className:o,"data-testid":s},c)=>{const{profile:f}=Dl(),{profilePictureUrl:h,hasProfilePicture:g}=U0(),[y,b]=w.useState(null),[m,v]=w.useState(!1);w.useEffect(()=>{const O=D=>{b(D.detail.profile)};return window.addEventListener("profileUpdated",O),()=>window.removeEventListener("profileUpdated",O)},[]),w.useEffect(()=>{b(null)},[f]),w.useEffect(()=>{v(!1)},[h]);const S=y||f,E=S!==null,k=O=>{const D=O.split(" ").filter(Boolean);return D.length===0?"":D.length===1?D[0][0].toUpperCase():(D[0][0]+D[D.length-1][0]).toUpperCase()},T=()=>g&&h&&!m?d.jsx(Ly,{src:h,alt:"Profile Picture",onError:()=>{v(!0)}}):E&&S?.displayName?d.jsx(By,{children:k(S.displayName)}):d.jsx(_y,{src:ua("/images/silhouette.png"),alt:"Profile Silhouette"});return d.jsxs(Uy,{ref:c,$hasProfile:E||g,onClick:i,className:o,"data-testid":s,"aria-label":E?"Edit profile":"Create profile",title:E?"Edit profile":"Create profile",children:[T(),d.jsx(Hy,{$hasProfile:E||g,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:d.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function B0(i,o,s){const{defaultDistance:c}=vu(),[f,h]=w.useState(c);w.useEffect(()=>{h(c)},[c]),w.useEffect(()=>{const m=v=>{const S=v.detail.profile;h(S.defaultDistance)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const g=i?.arrows&&i.arrows.length>0&&i.distance?i.distance:s??f,y=Kc,b=w.useCallback(m=>{h(m),o?.(m)},[o]);return{selectedDistance:g,availableDistances:y,selectDistance:b}}const qy=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${i=>i.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,Gy=u.div`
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
`,Xy=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,Qy=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,Vy=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,Zy=u.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,Ky=u.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 12px;
  border-radius: 8px;
  background: ${i=>i.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${i=>i.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${i=>i.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 80px;

  &:hover:not(:disabled) {
    background: ${i=>i.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${i=>i.$isSelected?"#2563eb":"#9ca3af"};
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
`,Jy=u.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Py=u.button`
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
`,Wy=({isOpen:i,selectedDistance:o,availableDistances:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),g=w.useRef({});w.useEffect(()=>{if(!i)return;const m=S=>{S.key==="Escape"&&f()},v=S=>{h.current&&!h.current.contains(S.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",v),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",v)}},[i,f]),w.useEffect(()=>{if(i){const m=g.current[o.label];m&&m.focus()}},[i,o]);const y=m=>{c(m),f()},b=m=>{const v=m.target;if(!v.closest('[role="radio"]'))return;const S=v.getAttribute("data-distance"),E=s.findIndex(O=>O.label===S);if(E===-1)return;let k=-1;const T=window.innerWidth<=768?2:3;switch(m.key){case"Enter":case" ":m.preventDefault(),y(s[E]);return;case"ArrowRight":m.preventDefault(),k=(E+1)%s.length;break;case"ArrowLeft":m.preventDefault(),k=(E-1+s.length)%s.length;break;case"ArrowDown":m.preventDefault(),k=E+T,k>=s.length&&(k=k%T,k>=s.length&&(k=s.length-1));break;case"ArrowUp":m.preventDefault(),k=E-T,k<0&&(k=Math.floor((s.length-1)/T)*T+E%T,k>=s.length&&(k=s.length-1));break;default:return}if(k!==-1){const O=s[k];g.current[O.label]?.focus()}};return i?d.jsx(qy,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:d.jsxs(Gy,{ref:h,children:[d.jsxs(Xy,{children:[d.jsx(Qy,{id:"distance-modal-title",children:"Select Distance"}),d.jsx(Py,{onClick:f,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),d.jsx(Vy,{children:d.jsx(Zy,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:b,children:s.map(m=>d.jsx(Ky,{ref:v=>{g.current[m.label]=v},$isSelected:o.label===m.label,onClick:()=>y(m),"data-distance":m.label,role:"radio","aria-checked":o.label===m.label,"aria-label":`Select ${m.label}`,title:`Select ${m.label}`,children:d.jsx(Jy,{children:m.label})},m.label))})})]})}):null},Fy=u.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,Iy=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,ev=u.div`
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
`,tv=u(Su)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,av=u.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,nv=u.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,Hc=u.button`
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

  ${i=>{switch(i.$variant){case"primary":return`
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
`,iv=u.input`
  display: none;
`,Yc=u.div`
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
`,lv=u.div`
  font-size: 12px;
  color: #ef4444;
`,rv=u.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,ov=({className:i})=>{const{profilePictureUrl:o,hasProfilePicture:s,isLoading:c,uploadProfilePicture:f,deleteProfilePicture:h,saveTemporaryImage:g,hasTemporaryImage:y}=U0(),b=w.useRef(null),[m,v]=w.useState(null),[S,E]=w.useState(!1),k=w.useCallback(()=>{v("Failed to load profile picture")},[]);xa.useEffect(()=>{const _=async()=>{if(y)try{await g()}catch{}};if(y)return window.addEventListener("profileUpdated",_),()=>window.removeEventListener("profileUpdated",_)},[y,g]);const T=()=>{v(null),b.current?.click()},O=async _=>{const U=_.target.files?.[0];if(U){E(!0),v(null);try{await f(U)||v("Failed to upload profile picture")}catch(B){v(B instanceof Error?B.message:"Upload failed")}finally{E(!1),b.current&&(b.current.value="")}}},D=async()=>{E(!0),v(null);try{await h()||v("Failed to delete profile picture")}catch(_){v(_ instanceof Error?_.message:"Delete failed")}finally{E(!1)}};return d.jsxs(Fy,{className:i,"data-testid":"profile-picture-upload",children:[d.jsx(ev,{"data-testid":"profile-picture-container",children:s&&o?d.jsx(tv,{src:o,alt:"Profile Picture",onError:k,"data-testid":"profile-picture-preview"}):d.jsx(av,{"data-testid":"profile-picture-placeholder",children:"👤"})}),d.jsxs(Iy,{children:[d.jsx(nv,{children:s?d.jsxs(d.Fragment,{children:[d.jsx(Hc,{type:"button",$variant:"secondary",onClick:T,disabled:c||S,"data-testid":"change-photo-button",children:S?d.jsx(Yc,{}):"Change"}),d.jsx(Hc,{type:"button",$variant:"danger",onClick:D,disabled:c||S,"data-testid":"remove-photo-button",children:S?d.jsx(Yc,{}):"Remove"})]}):d.jsx(Hc,{type:"button",$variant:"primary",onClick:T,disabled:c||S,"data-testid":"add-photo-button",children:S?d.jsx(Yc,{}):"Add Photo"})}),d.jsx(rv,{children:"Supports JPEG, PNG, WebP up to 5MB"}),m&&d.jsx(lv,{"data-testid":"upload-error",children:m})]}),d.jsx(iv,{ref:b,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:O})]})};function sv(){navigator.storage?.persist&&navigator.storage.persisted().then(i=>i?!0:navigator.storage.persist()).then(i=>{}).catch(i=>{})}const L0="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",Cl=4,go=20,H0=po.backupFormat,Y0=1;class to extends Error{}const yi=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),Ol=i=>typeof i=="string",$t=i=>typeof i=="string"&&i.length>0,Se=i=>typeof i=="number"&&Number.isFinite(i),vn=i=>Number.isInteger(i)&&i>=0,Sn=i=>typeof i=="boolean",cv=i=>i===null||Se(i),Hh=i=>i===void 0||Se(i),uv=i=>i==null||Ol(i),q0=i=>o=>typeof o=="string"&&i.includes(o),G0=q0(Wg),X0=q0(Fg),Q0=i=>typeof i=="string"&&/\d/.test(i),dv=i=>Number.isInteger(i)&&i>=0&&i<=10,eu=i=>i===void 0||Sn(i),qc=i=>i===void 0||vn(i),fv=new Set([...Array.from({length:21},(i,o)=>o),25]),Yh=i=>yi(i)&&fv.has(i.segment)&&[0,1,2,3].includes(i.multiplier)&&i.segment===0==(i.multiplier===0)&&!(i.segment===25&&i.multiplier===3),pv=i=>i===void 0||Yh(i)&&(i.aim===void 0||i.aim===null||Yh(i.aim)&&i.aim.multiplier>0)&&eu(i.edited),hv=i=>i===void 0||yi(i)&&Se(i.scored)&&qc(i.remainingBefore)&&qc(i.remainingAfter)&&eu(i.bust)&&eu(i.checkout)&&(i.player===void 0||vn(i.player)&&i.player<Cl)&&qc(i.marks),mv=i=>Array.isArray(i)&&i.length>=1&&i.length<=Cl&&i.every(o=>typeof o=="string"&&o.trim()!==""&&o.length<=go),xv=i=>i===void 0||yi(i)&&(i.mode==="practice"||i.mode==="x01"&&(i.start===301||i.start===501)&&Sn(i.doubleIn)&&Sn(i.doubleOut)||i.mode==="cricket"&&mv(i.players)),V0=i=>typeof i=="string"&&/^data:[^,]*;base64,/.test(i),gv={id:$t,display_name:Ol,default_bow_type:G0,default_distance:Q0,default_target_size:X0,created_at:Se,updated_at:Se},bv={id:$t,start_time:Se,end_time:cv,total_score:Se,arrow_count:vn,x_count:vn,ten_count:vn,average:Se,is_complete:Sn,round_id:uv,created_at:Se,seq:Se},yv={id:$t,session_id:$t,end_number:vn,end_total:Se,num_arrows:vn,target_size:X0,distance:Q0,bow_type:G0,created_at:Se,seq:Se},vv={id:$t,end_id:$t,x_coord:Se,y_coord:Se,score:dv,is_x_ring:Sn,is_miss:Sn,hit_timestamp:Se,created_at:Se,seq:Se},wv={...bv,game:xv},Sv={...yv,visit:hv},zv={...vv,score:i=>Number.isInteger(i)&&i>=0&&i<=60,dart:pv},Ev={id:$t,displayName:Ol,createdAt:Se,updatedAt:Se},jv={id:$t,dataUrl:V0,mimeType:Ol,fileSize:Se,width:Se,height:Se,createdAt:Se,updatedAt:Se},kv={id:$t,endId:$t,sessionId:$t,dataUrl:V0,mimeType:Ol,fileSize:Se,width:Hh,height:Hh,createdAt:Se,isSynced:i=>i===void 0||Sn(i)};function Qt(i){throw new to(`This backup is damaged (${i}).`)}function lo(i,o,s){yi(i)||Qt(`${s} is not a record`);for(const[c,f]of Object.entries(o))f(i[c])||Qt(`${s}.${c} is missing or invalid`);return i}function ao(i,o,s){Array.isArray(i)||Qt(`${s} is missing`);const c=new Set;return i.map((f,h)=>{const g=lo(f,o,`${s}[${h}]`);return c.has(g.id)&&Qt(`${s}[${h}].id is a duplicate`),c.add(g.id),g})}function Tv(i){yi(i)||Qt("data is missing");const o=i.user===null||i.user===void 0?null:lo(i.user,gv,"user"),s=ao(i.sessions,wv,"sessions"),c=ao(i.ends,Sv,"ends"),f=ao(i.arrows,zv,"arrows");f.forEach((y,b)=>{y.dart&&y.dart.segment*y.dart.multiplier!==y.score&&Qt(`arrows[${b}].score does not match its dart`)}),(!Number.isInteger(i.seq)||i.seq<1)&&Qt("seq is missing or invalid");const h=new Set(s.map(y=>y.id));c.forEach((y,b)=>{h.has(y.session_id)||Qt(`ends[${b}] refers to a missing session`)});const g=new Set(c.map(y=>y.id));return f.forEach((y,b)=>{g.has(y.end_id)||Qt(`arrows[${b}] refers to a missing end`)}),{user:o,sessions:s,ends:c,arrows:f,seq:i.seq}}function Av(i){const o=H0;let s;try{s=JSON.parse(i)}catch{throw new to("This file is not valid JSON.")}if(!yi(s)||s.format!==o)throw new to("This file is not a Darts backup.");const{version:c}=s;if((typeof c!="number"||!Number.isInteger(c)||c<1)&&Qt("version is missing or invalid"),c>Y0)throw new to("This backup was made by a newer version of the app. Update the app and try again.");const f=Tv(s.data),h=s.sharedUser===null||s.sharedUser===void 0?null:lo(s.sharedUser,Ev,"sharedUser"),g=s.profilePicture===null||s.profilePicture===void 0?null:lo(s.profilePicture,jv,"profilePicture"),y=s.endPictures===void 0?[]:ao(s.endPictures,kv,"endPictures");return{format:o,version:c,exportedAt:String(s.exportedAt??""),data:f,sharedUser:h,profilePicture:g,endPictures:y}}async function Rv(i){const[o,s,c]=await Promise.all([i.backend.exportData(),i.readSharedUser().catch(async g=>({profile:null,picture:await i.loadSportPicture()})),i.getEndPictures()]),f=async g=>{const{blob:y,...b}=g;return{...b,dataUrl:await i.toDataUrl(y)}},h=s.profile;return o.user&&h&&(o.user.display_name=h.displayName),{format:H0,version:Y0,exportedAt:new Date(i.now()).toISOString(),data:o,sharedUser:h&&{id:h.id,displayName:h.displayName,createdAt:h.createdAt,updatedAt:h.updatedAt},profilePicture:s.picture?await f(s.picture):null,endPictures:await Promise.all(c.map(f))}}function Z0(i){return{displayName:i.sharedUser?.displayName??i.data.user?.display_name??"",picture:i.profilePicture}}async function Mv(i,o){const s=await i.readSharedUser().catch(h=>null),c=Z0(o);if(!s)return{kind:"none",current:{displayName:"",picture:null},incoming:c};const f={displayName:s.profile?.displayName??"",picture:s.picture};return{kind:Ig(f,c),current:f,incoming:c}}async function Dv(i,o,s={}){const c=s.profile??"keep",f=async m=>{const{dataUrl:v,...S}=m;return{...S,blob:await i.toBlob(v)}};let h,g;try{h=o.profilePicture?await f(o.profilePicture):null,g=(await Promise.all(o.endPictures.map(f))).map(m=>({...m,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}const y={displayName:Z0(o).displayName,picture:h},b=m=>eb(m,y,c,i.newId,i.now());try{const m=b(await i.readSharedUser().catch(()=>({profile:null,picture:null}))),v=o.data.user&&{...o.data.user,display_name:m.profile.displayName};await i.backend.replaceData({...o.data,user:v})}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await i.replaceEndPictures(g)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}await i.updateSharedUser(b).catch(m=>{})}function Cv(i){return new Promise((o,s)=>{const c=new FileReader;c.onload=()=>o(String(c.result)),c.onerror=()=>s(c.error),c.readAsDataURL(i)})}async function Ov(i){return(await fetch(i)).blob()}function zu(){return{backend:ho(),readSharedUser:p0,updateSharedUser:lb,loadSportPicture:ib,getEndPictures:nb,replaceEndPictures:ab,toDataUrl:Cv,toBlob:Ov,newId:tb,now:()=>Date.now()}}async function Nv(){const i=await Rv(zu()),o=new Blob([JSON.stringify(i)],{type:"application/json"}),s=URL.createObjectURL(o),c=document.createElement("a");c.href=s,c.download=`${po.backupFilePrefix}-${i.exportedAt.slice(0,10)}.json`,document.body.appendChild(c),c.click(),document.body.removeChild(c),setTimeout(()=>URL.revokeObjectURL(s),1e4)}function $v(i){return Mv(zu(),i)}function Uv(i,o={}){return Dv(zu(),i,o)}const _v=u.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,Bv=u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,Lv=u.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,Hv=u.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,qh=u.button`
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
`,Yv=u.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${i=>i.$error?"#dc2626":"#047857"};
`;function qv(i,o){const s=i.displayName.trim(),c=o.displayName.trim(),f=!!i.picture&&!!o.picture&&!rb(i.picture,o.picture);return`This backup's profile has ${s&&c&&s!==c?`the name “${c}” instead of “${s}”${f?", and another photo":""}`:"another photo"}. The name and photo are also used by ${h0}.

Use the backup's profile? Cancel keeps the one on this device.`}function K0(){const i=w.useRef(null),[o,s]=w.useState(!1),[c,f]=w.useState(null),h=async()=>{s(!0),f(null);try{await Nv(),f({message:"Backup file downloaded.",error:!1})}catch{f({message:"Export failed.",error:!0})}finally{s(!1)}},g=async y=>{f(null);let b;try{b=Av(await y.text())}catch(v){f({message:v instanceof Error?v.message:"Invalid file.",error:!0});return}const m=b.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${m} session${m===1?"":"s"})? Data not in the backup will be lost.`)){s(!0);try{const{kind:v,current:S,incoming:E}=await $v(b),k=v==="conflict"&&window.confirm(qv(S,E))?"backup":"keep";await Uv(b,{profile:k}),window.location.reload()}catch(v){f({message:v instanceof Error?v.message:"Import failed.",error:!0}),s(!1)}}};return d.jsxs(_v,{"data-testid":"local-data-section",children:[d.jsx(Bv,{children:"Your data"}),d.jsx(Lv,{children:L0}),d.jsxs(Hv,{children:[d.jsx(qh,{type:"button",onClick:h,disabled:o,"data-testid":"export-data-button",children:"Export data"}),d.jsx(qh,{type:"button",onClick:()=>i.current?.click(),disabled:o,"data-testid":"import-data-button",children:"Import data"}),d.jsx("input",{ref:i,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:y=>{const b=y.target.files?.[0];y.target.value="",b&&g(b)}})]}),c&&d.jsx(Yv,{$error:c.error,role:"status",children:c.message})]})}const Gv=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${i=>i.$isOpen?"flex":"none"};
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
`,Xv=u.div`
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
`,Qv=u.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,Vv=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,Zv=u.button`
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
`,Kv=u.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,Jv=u.div`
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
`,Gh=u.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`;const Pv=u.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,Wv=u.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,Fv=u.input`
  width: 100%;
  padding: 10px 14px;
  border: 2px solid ${i=>i.$hasError?"#ef4444":"#e5e7eb"};
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  transition: all 0.2s ease;
  caret-color: #3b82f6; /* Override global transparent caret */

  &:focus {
    outline: none;
    border-color: ${i=>i.$hasError?"#ef4444":"#3b82f6"};
    box-shadow: 0 0 0 3px
      ${i=>i.$hasError?"rgba(239, 68, 68, 0.1)":"rgba(59, 130, 246, 0.1)"};
  }

  &::placeholder {
    color: #9ca3af;
  }
`,Iv=u.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,e2=u.p`
  margin: 6px 0 0 0;
  font-size: 12px;
  color: #6b7280;
`,t2=u.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,a2=u.div`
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
`,Xh=u.button`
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

  ${i=>i.$variant==="primary"?`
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
`,n2=u.div`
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
`;u.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`;u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;u.button`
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
`;u.div`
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
`;const i2=w.memo(({isOpen:i,onClose:o,triggerElementRef:s})=>{const c=w.useRef(null),f=w.useRef(null),h=w.useRef(null),g=w.useRef(null),{profile:y,saveProfile:b,validationErrors:m,validateDisplayName:v}=Dl(),{selectedBowType:S}=C0(),{availableDistances:E,selectedDistance:k}=B0(),{selectedTargetSize:T}=N0(),[O,D]=w.useState({displayName:"",defaultBowType:S,defaultDistance:k,defaultTargetSize:T}),[_,U]=w.useState(!1),[B,X]=w.useState(!1),[V,q]=w.useState(null);w.useEffect(()=>{i&&requestAnimationFrame(()=>{D({displayName:y?.displayName||"",defaultBowType:S,defaultDistance:k||E[0]||{value:18,label:"18m"},defaultTargetSize:T}),X(!1),q(null)})},[i,y,S,k,T,E]),w.useEffect(()=>{if(O.displayName.length>pi)q(`Display name must be no more than ${pi} characters`);else{const P=v(O.displayName);q(P)}},[O.displayName,v]);const Q=w.useRef(!1);w.useEffect(()=>{i?Q.current=!0:Q.current&&s?.current&&(Q.current=!1,s.current.focus())},[i,s]),w.useEffect(()=>{if(!i)return;const P={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=P.overflow,document.body.style.position=P.position,document.body.style.width=P.width}},[i]),w.useEffect(()=>{if(!i)return;const P=c.current?.querySelector("[data-modal-body]");if(!P)return;let N;const G=()=>{if(document.activeElement instanceof HTMLElement){const K=document.activeElement.tagName.toLowerCase();(K==="input"||K==="textarea")&&(clearTimeout(N),N=setTimeout(()=>{document.activeElement.blur()},100))}};return P.addEventListener("scroll",G,{passive:!0}),()=>{P.removeEventListener("scroll",G),clearTimeout(N)}},[i]),w.useEffect(()=>{if(!i)return;const P=G=>{if(G.key==="Escape"){o();return}if(G.key==="Tab"){const K=c.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(K&&K.length>0){const se=K[0],fe=K[K.length-1];G.shiftKey&&document.activeElement===se?(G.preventDefault(),fe.focus()):!G.shiftKey&&document.activeElement===fe&&(G.preventDefault(),se.focus())}}},N=G=>{c.current&&!c.current.contains(G.target)&&o()};return document.addEventListener("keydown",P),document.addEventListener("mousedown",N),()=>{document.removeEventListener("keydown",P),document.removeEventListener("mousedown",N)}},[i,o]),w.useEffect(()=>{i&&g.current&&requestAnimationFrame(()=>{g.current?.focus()})},[i]);const ee=w.useCallback((P,N)=>{D(G=>{const K={...G,[P]:N};return X(!0),K})},[]),te=async P=>{P.preventDefault(),U(!0);try{await b(O)&&(X(!1),o(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{U(!1)}},me=()=>{o()},de=V||m.displayName,oe=O.displayName.length>pi,ke=B&&!_&&!oe;return i?d.jsx(Gv,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:d.jsxs(Xv,{ref:c,"data-testid":"profile-modal",children:[d.jsxs(Qv,{children:[d.jsx(Vv,{id:"profile-modal-title",children:"Edit Profile"}),d.jsx(Zv,{ref:g,onClick:o,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),d.jsxs(Kv,{onSubmit:te,children:[d.jsxs(Jv,{"data-modal-body":!0,children:[d.jsx(Gh,{children:d.jsx(ov,{})}),d.jsx(Gh,{children:d.jsxs(Pv,{children:[d.jsx(Wv,{htmlFor:"displayName",children:"Name"}),d.jsx(Fv,{ref:f,id:"displayName",type:"text",value:O.displayName,onChange:P=>ee("displayName",P.target.value),placeholder:"Enter your name",maxLength:pi+10,$hasError:!!de,"aria-describedby":de?"displayName-error":void 0}),de&&d.jsxs(Iv,{id:"displayName-error",role:"alert",children:[d.jsx(t2,{children:"⚠"}),de]}),d.jsxs(e2,{"data-testid":"profile-shared-note",children:["Your name and photo are shared with ",h0," on this device."]})]})}),!1,d.jsx(K0,{})]}),d.jsxs(a2,{"data-testid":"profile-modal-footer",children:[d.jsx(Xh,{ref:h,type:"submit",$variant:"primary",disabled:!ke,"aria-label":"Save",title:"Save",children:_?d.jsx(n2,{}):d.jsx("span",{style:{color:"#10b981"},children:"✓"})}),d.jsxs(Xh,{type:"button",$variant:"secondary",onClick:me,disabled:_,"aria-label":"Cancel",title:"Cancel",children:[d.jsx("span",{style:{color:"#ef4444"},children:"✕"}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});u.div`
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
  color: ${i=>i.$color||"#1f2937"};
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
`;const l2=u.div`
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
`,r2=u.svg`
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
`,zl=u.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,o2=u.circle`
  stroke: ${i=>i.$isMiss?"#9ca3af":i.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${i=>i.$isMiss?"#6b7280":i.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${i=>i.$isMiss?.7:.9};
`,s2=u.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  font-size: 10px;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: ${i=>i.$isMiss?"#374151":"#000000"};
  stroke-width: 0.5;
  pointer-events: none;
  user-select: none;
`,c2=u.circle`
  fill: none;
  stroke: ${no.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,u2=({size:i,arrows:o,width:s=300,height:c=300,showNumbers:f=!0,showArrowScores:h=!0,expansionFactor:g=1.5,centroid:y=null,"data-testid":b})=>{const m=Fr[i],v=s*g,S=c*g,E=v/2,k=S/2,T=s/m.totalDiameter,O=[...m.rings].sort((D,_)=>_.outerRadius-D.outerRadius);return d.jsx(l2,{"data-testid":b,children:d.jsxs(r2,{width:v,height:S,viewBox:`0 0 ${v} ${S}`,children:[d.jsx("circle",{cx:E,cy:k,r:m.totalDiameter/2*T,fill:"#ffffff"}),O.map(D=>d.jsx("g",{children:d.jsx("circle",{cx:E,cy:k,r:D.outerRadius*T,fill:D.color,stroke:no.RING_LINE,strokeWidth:D.ring%2===1?2:1})},D.ring)),d.jsx(c2,{cx:E,cy:k,r:m.xRingRadius*T}),f&&m.rings.map(D=>{const _=(D.innerRadius+D.outerRadius)/2*T,U=D.color===no.WHITE?"#000000":"#ffffff",B=14;return d.jsxs("g",{children:[d.jsx(zl,{x:E,y:k-_,fontSize:B,fill:U,children:D.score}),d.jsx(zl,{x:E,y:k+_,fontSize:B,fill:U,children:D.score}),d.jsx(zl,{x:E-_,y:k,fontSize:B,fill:U,children:D.score}),d.jsx(zl,{x:E+_,y:k,fontSize:B,fill:U,children:D.score})]},`text-${D.ring}`)}),d.jsx(zl,{x:E,y:k,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),o.map(D=>{const _=zh(D.x,D.y,s,c,i),U=_.x+(v-s)/2,B=_.y+(S-c)/2;return d.jsxs("g",{"data-arrow":"true",children:[d.jsx(o2,{cx:U,cy:B,r:6,$isX:D.isX,$isMiss:D.isMiss,"data-arrow":"true"}),h&&d.jsx(s2,{x:U,y:B,$isMiss:D.isMiss,children:D.isMiss?"M":D.isX?"X":D.score})]},D.id)}),y&&(()=>{const D=zh(y.x,y.y,s,c,i),_=D.x+(v-s)/2,U=D.y+(S-c)/2;return d.jsxs("g",{"data-testid":"group-centre-marker",pointerEvents:"none",opacity:.75,children:[d.jsx("line",{x1:_-12,y1:U,x2:_+12,y2:U,stroke:"#111827",strokeWidth:2}),d.jsx("line",{x1:_,y1:U-12,x2:_,y2:U+12,stroke:"#111827",strokeWidth:2}),d.jsx("circle",{cx:_,cy:U,r:5,fill:"none",stroke:"#ffffff",strokeWidth:2})]})})()]})})};u.div`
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
  background: ${i=>{switch(i.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${i=>{switch(i.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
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
  width: ${i=>i.$width}%;
  height: 100%;
  background: ${i=>i.$color};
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
  display: ${i=>i.$isOpen?"flex":"none"};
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
    ${i=>i.$active?"#3b82f6":"transparent"};
  margin-bottom: -2px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  color: ${i=>i.$active?"#1f2937":"#6b7280"};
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
`;class d2{constructor(){At(this,"listeners",new Set);At(this,"_isOnline",du);At(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});At(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(o){return this.listeners.add(o),()=>{this.listeners.delete(o)}}notifyListeners(o){this.listeners.forEach(s=>{try{s(o)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const wn=new d2;function f2(){const[i,o]=xa.useState(wn.isOnline);return xa.useEffect(()=>wn.addListener(o),[]),i}function p2(i,o){return o?i.sessionToken&&i.sessionToken!==o?{action:"drop",reason:"token-mismatch"}:!i.sessionToken&&i.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:i.sessionToken??o}:{action:"defer"}}function h2(i){return{"Content-Type":"application/json","X-Session-Token":i}}const Qh=5,m2=1e3,x2=6e4;class g2{constructor(){At(this,"listeners",new Set);At(this,"isSyncing",!1);At(this,"pendingCount",0);At(this,"lastSyncTime");At(this,"lastError");At(this,"syncIntervalId");At(this,"handleNetworkChange",o=>{o&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});wn.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{wn.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const o=await Cc();this.pendingCount=o.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(o){return this.listeners.add(o),o(this.getStatus()),()=>{this.listeners.delete(o)}}notifyListeners(){const o=this.getStatus();this.listeners.forEach(s=>{try{s(o)}catch{}})}async syncAll(){if(!this.isSyncing&&wn.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const o=await Cc();if(o.length===0)return;const s=o.sort((c,f)=>c.timestamp-f.timestamp);for(const c of s)await this.syncItem(c);this.lastSyncTime=Date.now()}catch(o){this.lastError=o instanceof Error?o.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(o){const s=ob(o);try{const c=await Xa(),f=p2(s,c);if(f.action==="defer")return;if(f.action==="drop"){await yl(s.id);return}if(s.type==="upload-picture")await this.syncPictureUpload(s,f.token);else{const h=await fetch(s.endpoint,{method:s.method,headers:h2(f.token),body:JSON.stringify(s.data)});if(!h.ok){if(h.status===401||h.status===403){const g=await h.json().catch(()=>({}));if(g.code!=="ORIGIN_NOT_ALLOWED"&&(g.code==="SESSION_NOT_FOUND"||g.error?.includes("expired")||g.error?.includes("invalid"))){await yl(s.id);return}}throw new Error(`HTTP ${h.status}: ${h.statusText}`)}await yl(s.id)}}catch(c){if(s.retryCount+=1,s.lastError=c instanceof Error?c.message:"Unknown error",s.retryCount>=Qh)await Eh(s);else{const f=Math.min(m2*Math.pow(2,s.retryCount),x2);await Eh(s),await new Promise(h=>setTimeout(h,f))}}}async syncPictureUpload(o,s){try{const c=o.data,{pictureId:f,sessionId:h,endId:g}=c,y=await sb(f);if(!y)throw new Error(`Picture ${f} not found in offline storage`);if(!y.blob)throw new Error(`Picture ${f} has no blob data`);const b=new FormData,m=new File([y.blob],`picture_${f}.jpg`,{type:y.mimeType});b.append("endPicture",m);const v=await fetch(o.endpoint,{method:"POST",headers:{"X-Session-Token":s},body:b});if(!v.ok){const E=await v.text();throw new Error(`HTTP ${v.status}: ${v.statusText} - ${E}`)}const S=await v.json();await cb(f),await yl(o.id)}catch(c){throw c}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const o=await Cc();for(const s of o)s.retryCount>=Qh&&await yl(s.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const tu=new g2;function b2(){const[i,o]=xa.useState(tu.getStatus());return xa.useEffect(()=>tu.addListener(o),[]),i}function y2(){return tu.triggerSync()}u.div`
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
  color: ${i=>i.$ahead===null?"#6b7280":i.$ahead?"#059669":"#dc2626"};
`;u.div`
  font-weight: 600;
  color: #1d4ed8;
`;u.div`
  font-size: 12px;
  color: #6b7280;
`;const Ee="(orientation: landscape) and (max-height: 500px)",J0=su`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
`,v2=su`
  @media ${Ee} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`,P0=i=>su`
  grid-area: target;
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  min-width: 0;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Side-column layout: if the column outgrows the screen and it scrolls,
     the target stays one screen tall and in view. */
  @media ${i} {
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 24px);
  }
`,w2=P0(Ee),W0=po.localNoteDismissedKey,mi="--local-note-space",S2=8,z2=u.div`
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
`,E2=u.button`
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
`;function j2(){try{return localStorage.getItem(W0)==="1"}catch{return!1}}function k2(){const[i,o]=w.useState(j2),s=w.useRef(null);if(w.useLayoutEffect(()=>{const f=s.current;if(!f)return;const h=document.documentElement,g=()=>{const b=window.innerHeight-f.getBoundingClientRect().top+S2;h.style.setProperty(mi,`${Math.max(0,Math.ceil(b))}px`)};g(),window.addEventListener("resize",g);const y=typeof ResizeObserver>"u"?null:new ResizeObserver(g);return y?.observe(f),()=>{window.removeEventListener("resize",g),y?.disconnect(),h.style.removeProperty(mi)}},[i]),i)return null;const c=()=>{try{localStorage.setItem(W0,"1")}catch{}o(!0)};return d.jsxs(z2,{ref:s,role:"note","data-testid":"local-mode-note",children:[d.jsx("span",{children:L0}),d.jsx(E2,{type:"button",onClick:c,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const T2=u.button`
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
`,A2=u.div`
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
`,R2=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({currentEnd:i,onSelect:o,fixedDistance:s,className:c,"data-testid":f})=>{const{selectedDistance:h,availableDistances:g,selectDistance:y}=B0(i,o,s),[b,m]=w.useState(!1),v=()=>{m(!0)},S=()=>{m(!1)},E=async k=>{await y(k)};return d.jsxs(R2,{className:c,"data-testid":f,children:[d.jsxs(T2,{onClick:v,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${h.label}. Click to change distance.`,title:`Current: ${h.label}`,"data-testid":"distance-selector-button",children:[h.label,d.jsx(A2,{"aria-hidden":"true"})]}),d.jsx(Wy,{isOpen:b,selectedDistance:h,availableDistances:g,onSelect:E,onClose:S})]})});function Vh(){return!du}const M2=(i,o)=>{const[s,c]=w.useState([]),[f,h]=w.useState(!1),[g,y]=w.useState(null),b=w.useRef(new Set),m=w.useCallback(async()=>{if(!(!i||!o)){h(!0),y(null);try{const k=(await ub(o)).map(O=>{const D=URL.createObjectURL(O.blob);return b.current.add(D),{id:O.id,endId:O.endId,mimeType:O.mimeType,fileSize:O.fileSize,width:O.width||0,height:O.height||0,url:D,createdAt:O.createdAt,updatedAt:O.createdAt}});c(k);const T=Vh()}catch(E){const k=E instanceof Error?E.message:"Failed to fetch end pictures";y(k)}finally{h(!1)}}},[i,o]),v=w.useCallback(async E=>{if(!i||!o)return y("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(E.type.toLowerCase())){const T=`Invalid file type: ${E.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return y(T),!1}try{const T=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let O,D;try{const V=await createImageBitmap(E);O=V.width,D=V.height,V.close()}catch{}const _={id:T,endId:o,sessionId:i,blob:E,mimeType:E.type,fileSize:E.size,width:O,height:D,createdAt:Date.now(),isSynced:!1};await fb(_);const U=URL.createObjectURL(E);b.current.add(U);const B={id:T,endId:o,mimeType:E.type,fileSize:E.size,width:O||0,height:D||0,url:U,createdAt:_.createdAt,updatedAt:_.createdAt};c(V=>[...V,B]);const X=Vh();return!0}catch(T){const O=T instanceof Error?T.message:"Upload failed";return y(O),!1}},[i,o]),S=w.useCallback(async E=>{const k=await Xa();if(!k||!i||!o)return y("Missing authentication or session/end information"),!1;try{const O=await(await fetch(`${db}/sessions/${i}/ends/${o}/pictures/${E}`,{method:"DELETE",headers:{"X-Session-Token":k}})).json();if(!O.success)throw new Error(O.error||"Failed to delete picture");return c(D=>{const _=D.find(U=>U.id===E);return _&&_.url.startsWith("blob:")&&(URL.revokeObjectURL(_.url),b.current.delete(_.url)),D.filter(U=>U.id!==E)}),!0}catch(T){const O=T instanceof Error?T.message:"Delete failed";return y(O),!1}},[i,o]);return w.useEffect(()=>{m()},[m]),w.useEffect(()=>{const E=b.current;return()=>{E.forEach(k=>{k.startsWith("blob:")&&URL.revokeObjectURL(k)}),E.clear()}},[]),{pictures:s,isLoading:f,error:g,uploadEndPicture:v,deleteEndPicture:S,refetch:m}},F0=({src:i,alt:o,className:s,style:c,onLoad:f,"data-testid":h})=>/^(blob|data):/.test(i)?d.jsx("img",{src:i,alt:o,className:s,style:c,onLoad:f,draggable:!1,"data-testid":h}):d.jsx(Su,{src:i,alt:o,className:s,style:c,onLoad:f,draggable:!1,"data-testid":h});function I0(i){return i.flatMap(o=>o.photos)}function em(i,o){const s=i.findIndex(c=>c.key===o);return s<0?null:s}function D2(i,o,s){return s<=0?0:Math.min(s-1,Math.max(0,i+o))}function C2(i,o){return`${i+1} / ${o}`}const Zh=50;function O2(i,o){const s=Math.abs(i),c=Math.abs(o);return s>=Zh&&s>2*c?i<0?"next":"previous":o>=2*Zh&&o>2*s?"close":null}function N2(i,o,s){return o<=0?-1:i<0?s?o-1:0:(i+(s?o-1:1))%o}function tm(i){const{width:o,height:s}=i;return!o||!s||o<=0||s<=0?null:o/s}const $2=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: flex-start;
  min-width: 0;
`,U2=u.button`
  display: block;
  flex: none;
  height: var(--photo-h, 140px);
  max-width: 100%;
  padding: 0;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #f3f4f6;
  cursor: zoom-in;

  &:hover {
    border-color: #9ca3af;
  }

  &:focus-visible {
    outline: 3px solid #3b82f6;
    outline-offset: 2px;
  }
`,_2=u(F0)`
  display: block;
  height: 100%;
  width: auto;
  min-width: calc(var(--photo-h, 140px) / 2);
  max-width: min(100%, calc(var(--photo-h, 140px) * 2));
  object-fit: cover;
`,au=({photos:i,onOpen:o,testId:s,className:c})=>i.length===0?null:d.jsx($2,{className:c,"data-testid":"photo-strip",children:i.map(f=>{const h=tm(f);return d.jsx(U2,{type:"button",onClick:g=>{g.currentTarget.focus(),o(f)},"aria-label":`View ${f.alt}`,title:"View full size","data-testid":s,children:d.jsx(_2,{src:f.url,alt:f.alt,style:h?{aspectRatio:`auto ${h}`}:void 0})},f.key)})}),B2=u.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  background: rgba(10, 10, 12, 0.97);
  color: #f9fafb;
  outline: none;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
`,L2=u.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 16px;
`,H2=u.h2`
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
`,Y2=u.span`
  flex: none;
  font-size: 14px;
  color: #d1d5db;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,am=u.button`
  flex: none;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.26);
  }

  &:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
  }
`,q2=u.div`
  position: relative;
  flex: 1 1 0;
  min-height: 0;
  touch-action: ${i=>i.$zoomed?"auto":"pinch-zoom"};
`,G2=u.div`
  position: absolute;
  inset: 4px 8px 8px;
  display: grid;
  place-items: center;
  container-type: size;
`,X2=u(F0)`
  display: block;
  max-width: 100cqw;
  max-height: 100cqh;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
`;function Q2(i){if(i)return{width:`min(100cqw, ${100*i}cqh)`,height:"auto",aspectRatio:String(i)}}const Kh=u(am)`
  position: absolute;
  top: 50%;
  ${i=>i.$side}: 8px;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  font-size: 34px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.35);

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }

  &:disabled {
    visibility: hidden;
  }
`,ro=()=>(window.visualViewport?.scale??1)>1.01;function V2(){const[i,o]=w.useState(ro);return w.useEffect(()=>{const s=window.visualViewport;if(!s)return;const c=()=>o(ro());return s.addEventListener("resize",c),()=>s.removeEventListener("resize",c)},[]),i}const Z2='button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';let El=null;const Jh="photoViewer";function K2(i){const o=w.useId(),s=w.useRef(i);w.useEffect(()=>{s.current=i}),w.useEffect(()=>{El!==null&&(clearTimeout(El),El=null);const c=()=>window.history.state?.[Jh]===o;c()||window.history.pushState({...window.history.state,[Jh]:o},"");let f=!1;const h=()=>{c()||(f=!0,s.current())};return window.addEventListener("popstate",h),()=>{window.removeEventListener("popstate",h),!f&&(El=setTimeout(()=>{El=null,c()&&window.history.back()},0))}},[o])}const nm=({photos:i,index:o,onIndexChange:s,onClose:c})=>{const f=w.useId(),h=w.useRef(null),g=w.useRef(null),y=w.useRef(null),b=w.useRef(null),m=w.useRef(new Set),v=w.useRef(!1),[S,E]=w.useState({}),k=V2(),T=i.length,O=i[Math.min(Math.max(o,0),T-1)],D=w.useCallback(q=>{const Q=D2(o,q,T);Q!==o&&s(Q)},[o,T,s]);if(K2(c),w.useEffect(()=>{const q=document.activeElement instanceof HTMLElement?document.activeElement:null;h.current?.focus();const Q=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=Q,q?.isConnected&&q.focus()}},[]),w.useEffect(()=>{const q=h.current;q&&!q.contains(document.activeElement)&&q.focus()},[o]),w.useEffect(()=>{const q=Q=>{if(Q.key==="Escape")Q.preventDefault(),Q.stopPropagation(),c();else if(Q.key==="ArrowRight")Q.preventDefault(),D(1);else if(Q.key==="ArrowLeft")Q.preventDefault(),D(-1);else if(Q.key==="Tab"&&h.current){const ee=Array.from(h.current.querySelectorAll(Z2)).filter(de=>de.getClientRects().length>0),te=ee.indexOf(document.activeElement),me=N2(te,ee.length,Q.shiftKey);Q.preventDefault(),ee[me]?.focus()}};return document.addEventListener("keydown",q,!0),()=>document.removeEventListener("keydown",q,!0)},[D,c]),!O)return null;const _=S[O.key]??tm(O)??null,U=q=>{if(v.current){v.current=!1;return}const Q=q.target;(Q===h.current||Q===g.current||Q===y.current)&&c()},B=q=>{v.current=!1,q.pointerType!=="mouse"&&(m.current.add(q.pointerId),b.current=m.current.size>1||ro()?null:{x:q.clientX,y:q.clientY,id:q.pointerId})},X=q=>{m.current.delete(q.pointerId),b.current?.id===q.pointerId&&(b.current=null)},V=q=>{m.current.delete(q.pointerId);const Q=b.current;if(b.current=null,!Q||Q.id!==q.pointerId||ro())return;const ee=O2(q.clientX-Q.x,q.clientY-Q.y);ee&&(v.current=!0,setTimeout(()=>{ee==="close"?c():D(ee==="next"?1:-1)},0))};return K1.createPortal(d.jsxs(B2,{ref:h,role:"dialog","aria-modal":"true","aria-labelledby":f,tabIndex:-1,onClick:U,"data-testid":"photo-viewer",children:[d.jsxs(L2,{children:[d.jsx(H2,{id:f,"data-testid":"photo-viewer-caption",children:O.caption}),T>1&&d.jsx(Y2,{"data-testid":"photo-viewer-counter",children:C2(o,T)}),d.jsx(am,{type:"button",onClick:c,"aria-label":"Close",title:"Close (Esc)","data-testid":"photo-viewer-close",children:"×"})]}),d.jsxs(q2,{ref:g,$zoomed:k,onPointerDown:B,onPointerUp:V,onPointerCancel:X,children:[d.jsx(G2,{ref:y,"data-testid":"photo-viewer-stage",children:d.jsx(X2,{src:O.url,alt:O.alt,style:Q2(_),onLoad:q=>{const Q=q.currentTarget;if(!Q.naturalWidth||!Q.naturalHeight)return;const ee=Q.naturalWidth/Q.naturalHeight;E(te=>te[O.key]===ee?te:{...te,[O.key]:ee})},"data-testid":"photo-viewer-image"},O.key)}),T>1&&d.jsxs(d.Fragment,{children:[d.jsx(Kh,{type:"button",$side:"left",onClick:()=>D(-1),disabled:o<=0,"aria-label":"Previous photo",title:"Previous (←)","data-testid":"photo-viewer-prev",children:"‹"}),d.jsx(Kh,{type:"button",$side:"right",onClick:()=>D(1),disabled:o>=T-1,"aria-label":"Next photo",title:"Next (→)","data-testid":"photo-viewer-next",children:"›"})]})]})]}),document.body)};function J2(i){return`End ${i.endNumber} · ${i.endTotal} point${i.endTotal===1?"":"s"}`}const P2="Other photo";function W2(i,o){const s=[...i].sort((b,m)=>b.endNumber-m.endNumber),c=new Map(s.map(b=>[b.id,b])),f=new Map(s.map(b=>[b.endNumber,b])),h=new Map,g=[],y=[...o].sort((b,m)=>(b.createdAt??0)-(m.createdAt??0));for(const b of y){const m=c.get(b.endId)??(b.endNumber>0?f.get(b.endNumber):void 0);if(!m){g.push({key:b.id,url:b.url,alt:"Session picture",caption:P2,width:b.width||void 0,height:b.height||void 0});continue}h.set(m,[...h.get(m)??[],{key:b.id,url:b.url,alt:`End ${m.endNumber} picture`,caption:J2(m),width:b.width||void 0,height:b.height||void 0}])}return{ends:s.map(b=>({end:b,photos:h.get(b)??[]})),others:g}}const F2=u.div`
  /* Target (and picture) height: smaller on phones */
  --end-size: 150px;
  --photo-h: var(--end-size);
  background: #ffffff;
  border-radius: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  box-sizing: border-box;
  overflow: auto;

  @media (max-width: 768px), (max-height: 500px) {
    --end-size: 120px;
    padding: 8px;
  }

  /* Phones turned sideways: a row of ends fits beside the statistics */
  @media (max-height: 500px) {
    --end-size: 100px;
  }
`,I2=u.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 10px;

  @media (max-width: 768px), (max-height: 500px) {
    gap: 8px;
  }
`,im=u.li`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 8px;
  max-width: 100%;
  min-width: 0;
  padding: 6px;
  box-sizing: border-box;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
`,ew=u.button`
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  border-radius: 6px;

  &:focus-visible {
    outline: 3px solid #3b82f6;
    outline-offset: 2px;
  }
`,Ph=u.span`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
`,tw=u(im)`
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`,aw=u.span`
  display: block;
  width: var(--end-size);
  height: var(--end-size);
`,nw=u.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,iw=({ends:i,pictures:o,onSelectEnd:s,className:c})=>{const{ends:f,others:h}=w.useMemo(()=>W2(i,o),[i,o]),g=w.useMemo(()=>I0([...f,{photos:h}]),[f,h]),[y,b]=w.useState(null),m=v=>b(em(g,v));return y!==null&&g.length===0&&b(null),d.jsxs(F2,{className:c,"data-testid":"summary-ends",children:[f.length===0?d.jsx(nw,{children:"No ends in this session."}):d.jsxs(I2,{children:[f.map(({end:v,photos:S})=>d.jsxs(im,{"data-testid":"summary-end","data-end-number":v.endNumber,children:[d.jsxs(ew,{type:"button",onClick:()=>s(v),title:"Show this end","aria-label":`End ${v.endNumber} - ${v.endTotal} points: show this end`,children:[d.jsxs(Ph,{"data-testid":"summary-end-label",children:["End ",v.endNumber," - ",v.endTotal," points"]}),d.jsx(aw,{"data-testid":"summary-end-target",children:d.jsx(u2,{size:v.targetSize||"122cm",arrows:v.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})})]}),d.jsx(au,{photos:S,onOpen:E=>m(E.key),testId:"end-photo"})]},v.id)),h.length>0&&d.jsxs(tw,{"data-testid":"summary-other-photos",children:[d.jsx(Ph,{children:"Other photos"}),d.jsx(au,{photos:h,onOpen:v=>m(v.key),testId:"other-photo"})]})]}),y!==null&&g.length>0&&d.jsx(nm,{photos:g,index:Math.min(y,g.length-1),onIndexChange:b,onClose:()=>b(null)})]})},lm=({title:i,subtitle:o,showSpinner:s=!1})=>d.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[s&&d.jsxs(d.Fragment,{children:[d.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),d.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),d.jsxs("div",{style:{textAlign:"center"},children:[d.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:i}),o&&d.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:o})]})]}),lw=u.div`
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
`,rw=u.div`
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
`;const nu=`${Ee}, (orientation: landscape) and (min-aspect-ratio: 6/5)`;u(lw)`
  ${J0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${mi}, 0px));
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
  @media ${nu} {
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
`;u(rw)`
  flex: none;
  grid-area: header;
  position: relative;

  @media ${Ee} {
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

  @media ${Ee} {
    top: 8px;
    right: 12px;
  }
`;u.div`
  ${P0(nu)}

  @media ${nu} {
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

  ${i=>i.$isConnected==="left"?"border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;":i.$isConnected==="right"?"border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;":""}

  ${i=>{switch(i.$variant){case"primary":return`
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

  ${i=>i.$isConnected==="left"?"border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;":i.$isConnected==="right"?"border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;":""}

  ${i=>{switch(i.$variant){case"primary":return`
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
    max(8px, env(safe-area-inset-bottom, 0px), var(${mi}, 0px));
  overflow-y: auto;
  background: #f8f9fa;
`;u(iw)`
  flex: 0 1 auto;
  min-height: min(160px, 40dvh);
`;u.div`
  flex: none;
  display: flex;
  justify-content: center;
  margin-top: auto;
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

  ${i=>i.variant==="complete"?`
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

  ${i=>i.score===10?`
      background: #dcfce7;
      color: #166534;
      border: 2px solid #bbf7d0;
    `:i.score>=8?`
      background: #dbeafe;
      color: #1d4ed8;
      border: 2px solid #bfdbfe;
    `:i.score>=6?`
      background: #fef3c7;
      color: #92400e;
      border: 2px solid #fde68a;
    `:i.score>0?`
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

  ${i=>i.variant==="x-ring"?`
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
    `:i.variant==="miss"?`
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

  ${i=>{switch(i.$mimeType){case"image/jpeg":return`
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

  ${i=>{switch(i.$variant){case"danger":return`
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
  cursor: ${i=>i.$hasOnClick?"pointer":"default"};
  transition: all 0.2s ease;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  &:hover {
    ${i=>i.$hasOnClick&&`
      background: #f9fafb;
      border-color: #9ca3af;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    `}
  }

  &:active {
    ${i=>i.$hasOnClick&&`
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

  ${i=>i.$variant==="primary"?`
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

  ${i=>{switch(i.$status){case"active":return`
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

  ${i=>i.$active?`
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

  ${i=>i.variant==="primary"?`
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

  ${i=>i.actionType.includes("delete")?`
        background: #fecaca;
        color: #dc2626;
        border: 1px solid #f87171;
      `:i.actionType.includes("reset")?`
        background: #fef3c7;
        color: #d97706;
        border: 1px solid #fde68a;
      `:i.actionType.includes("view")||i.actionType.includes("health")?`
        background: #dbeafe;
        color: #1d4ed8;
        border: 1px solid #bfdbfe;
      `:i.actionType.includes("export")?`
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

  ${i=>i.active?`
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

  ${i=>i.$variant==="danger"?`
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

  ${i=>{switch(i.$variant){case"success":return"background: #d1fae5; color: #065f46;";case"warning":return"background: #fef3c7; color: #92400e;";case"error":return"background: #fee2e2; color: #991b1b;"}}}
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
  background: ${i=>{switch(i.$status){case"online":return"#10b981";case"offline":return"#ef4444";case"checking":return"#f59e0b"}}};
  box-shadow: 0 0 8px
    ${i=>{switch(i.$status){case"online":return"rgba(16, 185, 129, 0.6)";case"offline":return"rgba(239, 68, 68, 0.6)";case"checking":return"rgba(245, 158, 11, 0.6)"}}};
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

  ${i=>{switch(i.$variant){case"primary":return`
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

  ${i=>{switch(i.$variant){case"primary":return`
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
  display: ${i=>i.$isOpen?"flex":"none"};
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
  background: ${i=>i.$active?"#f0f9ff":"transparent"};
  border: 1px solid ${i=>i.$active?"#bfdbfe":"transparent"};
  border-radius: 8px;
  color: ${i=>i.$active?"#1d4ed8":"#374151"};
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
  display: ${i=>i.$isOpen?"flex":"none"};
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
`;const ow=cu`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,sw=cu`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,cw=u.div`
  position: fixed;
  top: 20px;
  right: 20px;
  background: #10b981;
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: ${i=>i.$isVisible?"flex":"none"};
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  z-index: 1001;
  min-width: 200px;
  max-width: 400px;
  animation: ${i=>i.$isExiting?sw:ow} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,uw=u.span`
  font-size: 16px;
  color: white;
`,dw=({message:i,isVisible:o,onClose:s,duration:c=1e3})=>{const[f,h]=w.useState(!1);return w.useEffect(()=>{if(o){h(!1);const g=setTimeout(()=>{h(!0),setTimeout(s,300)},c);return()=>clearTimeout(g)}},[o,c,s]),o?d.jsxs(cw,{$isVisible:o,$isExiting:f,"data-testid":"toast-notification",children:[d.jsx(uw,{children:"✓"}),i]}):null};function fw(){const i=f2(),o=b2(),[s,c]=xa.useState(!1);xa.useEffect(()=>{if(o.pendingCount>0||o.isSyncing)c(!0);else{const h=setTimeout(()=>c(!1),3e3);return()=>clearTimeout(h)}},[o.pendingCount,o.isSyncing]);const f=()=>{y2()};return i&&!s?null:d.jsxs("div",{className:"offline-indicator",children:[!i&&d.jsxs("div",{className:"network-status offline",children:[d.jsx("span",{className:"status-icon",children:"⚠️"}),d.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),s&&d.jsxs("div",{className:`sync-status ${o.isSyncing?"syncing":o.lastError?"error":"pending"}`,children:[o.isSyncing&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon spinning",children:"🔄"}),d.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!o.isSyncing&&o.pendingCount>0&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon",children:"📤"}),d.jsxs("span",{className:"sync-text",children:[o.pendingCount," item",o.pendingCount!==1?"s":""," pending sync"]}),i&&d.jsx("button",{className:"retry-button",onClick:f,"aria-label":"Retry sync",children:"Retry"})]}),!o.isSyncing&&o.pendingCount===0&&o.lastSyncTime&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon",children:"✅"}),d.jsx("span",{className:"sync-text",children:"All data synced"})]}),o.lastError&&d.jsxs("span",{className:"sync-error",title:o.lastError,children:["Error: ",o.lastError]})]})]})}function Wh(i){return i.url}const pw=500;function hw(){const[i,o]=w.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});w.useEffect(()=>{let f=!0;const h=async y=>{if(wn.isOnline)try{performance.mark("init-data-fetch-start");const[b,m]=await Promise.allSettled([Nt.getProfile(),Nt.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!f)return;if(b.status==="rejected"){const k=b.reason;if(k instanceof Error&&(k.message.includes("401")||k.message.includes("Unauthorized")||k.message.includes("Invalid session token")||k.message.toLowerCase().includes("invalid token"))){hb(),f&&o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const v=b.status==="fulfilled"&&b.value?{...b.value,createdAt:b.value.createdAt||Date.now(),updatedAt:b.value.updatedAt||Date.now()}:null,S=m.status==="fulfilled"&&m.value?m.value:null,E=S?Wh(S):null;if(!f)return;o({isInitialized:!0,isLoading:!1,profile:v,profilePictureUrl:E,profilePictureMetadata:S,sessionToken:y}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),E&&y&&Fc(E,y).catch(k=>{})}catch{if(!f)return;o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:y})}};return(async()=>{performance.mark("app-init-start"),await pb().catch(b=>{}),performance.mark("token-fetch-start");const y=await Xa();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),f&&(o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:y}),wn.isOnline&&(y?h(y).catch(b=>{}):Nt.getProfile().then(async()=>{const b=await Xa();b&&f&&await h(b)}).catch(b=>{})))})(),()=>{f=!1}},[]);const s=w.useCallback(async()=>{try{const f=await Nt.getProfile();if(f){const h={...f,createdAt:f.createdAt||Date.now(),updatedAt:f.updatedAt||Date.now()};o(g=>({...g,profile:h}))}else o(h=>({...h,profile:null}))}catch{o(h=>({...h,profile:null}))}},[]),c=w.useCallback(async()=>{try{const f=await Nt.getProfilePictureMetadata();if(f){const h=Wh(f);o(y=>({...y,profilePictureUrl:h,profilePictureMetadata:f}));const g=await Xa();g&&Fc(h,g).catch(y=>{})}else o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}catch{o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return w.useEffect(()=>{let f=!1,h=0;const g=async()=>{if(!(document.visibilityState!=="visible"||f)&&!(Date.now()-h<pw)){f=!0,h=Date.now();try{const[y,b]=await Promise.all([p0(),Nt.getProfilePictureMetadata()]);o(m=>{const v=y.profile?.displayName,S=v===void 0||m.profile?.displayName===v,E=b?.url??null;return S&&m.profilePictureUrl===E?m:{...m,profile:S||!m.profile?m.profile:{...m.profile,displayName:v},profilePictureUrl:E,profilePictureMetadata:b}})}catch{}finally{f=!1}}};return window.addEventListener("focus",g),document.addEventListener("visibilitychange",g),()=>{window.removeEventListener("focus",g),document.removeEventListener("visibilitychange",g)}},[]),{...i,refreshProfile:s,refreshProfilePicture:c}}function mw({children:i}){const o=hw();return d.jsx(D0.Provider,{value:o,children:i})}const ne={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},Eu=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],Be=25,xw={segment:0,multiplier:0,score:0,isMiss:!0};function di(i,o){return{segment:i,multiplier:o,score:i*o,isMiss:!1}}function rm(i,o){return(Math.atan2(i,-o)*180/Math.PI+360)%360}function ju(i,o){const s=Math.hypot(i,o);if(s<=ne.innerBull)return di(Be,2);if(s<=ne.outerBull)return di(Be,1);if(s>ne.doubleOuter)return xw;const c=Math.floor((rm(i,o)+9)%360/18)%20,f=Eu[c];return s<ne.trebleInner?di(f,1):s<=ne.trebleOuter?di(f,3):s<ne.doubleInner?di(f,1):di(f,2)}function fa(i){return i.multiplier===0||i.segment===0?"Miss":i.segment===Be?i.multiplier===2?"Bull":"25":i.multiplier===3?`T${i.segment}`:i.multiplier===2?`D${i.segment}`:String(i.segment)}function om(i){const o=Eu.indexOf(i);if(o<0)throw new Error(`No segment ${i}`);return o*18}function gw(i){return i.segment===Be?i.multiplier===2?[0,ne.innerBull]:[ne.innerBull,ne.outerBull]:i.multiplier===3?[ne.trebleInner,ne.trebleOuter]:i.multiplier===2?[ne.doubleInner,ne.doubleOuter]:[ne.trebleOuter,ne.doubleInner]}function kl(i,o){const s=o*Math.PI/180;return{x:i*Math.sin(s),y:-i*Math.cos(s)}}function sm(i){if(i.segment===Be||i.segment===0)return{x:0,y:0};const[o,s]=gw(i);return kl((o+s)/2,om(i.segment))}function bw(i,o,s){const c=ju(i,o);if(c.segment===s.segment&&c.multiplier===s.multiplier)return{x:i,y:o};const f=Math.hypot(i,o),h=rm(i,o),g=.05,y=(k,T,O)=>Math.min(Math.max(k,T+g),O-g);if(s.multiplier===0||s.segment===0)return kl(ne.doubleOuter+1,h);if(s.segment===Be){const[k,T]=s.multiplier===2?[0,ne.innerBull]:[ne.innerBull,ne.outerBull];return kl(y(f,k,T),h)}const b=om(s.segment),m=(h-b+540)%360-180,v=b+Math.min(Math.max(m,-8.5),8.5);if(s.multiplier===1){const k=y(f,ne.outerBull,ne.trebleInner),T=y(f,ne.trebleOuter,ne.doubleInner);return kl(Math.abs(k-f)<=Math.abs(T-f)?k:T,v)}const[S,E]=s.multiplier===3?[ne.trebleInner,ne.trebleOuter]:[ne.doubleInner,ne.doubleOuter];return kl(y(f,S,E),v)}const Xt={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},Mt=ne.radius;function jl(i,o){const s=o*Math.PI/180;return`${(i*Math.sin(s)).toFixed(4)} ${(-i*Math.cos(s)).toFixed(4)}`}function yw(i,o,s,c){return`M${jl(i,s)} L${jl(o,s)} A${o} ${o} 0 0 1 ${jl(o,c)} L${jl(i,c)} A${i} ${i} 0 0 0 ${jl(i,s)} Z`}function Fh(i){const o=ne.doubleOuter+2.7,s=i*Math.PI/180;return{x:o*Math.sin(s),y:-o*Math.cos(s)}}const vw=[{r0:ne.outerBull,r1:ne.trebleInner,scoring:!1,name:"s"},{r0:ne.trebleInner,r1:ne.trebleOuter,scoring:!0,name:"t"},{r0:ne.trebleOuter,r1:ne.doubleInner,scoring:!1,name:"s"},{r0:ne.doubleInner,r1:ne.doubleOuter,scoring:!0,name:"d"}],ww=xa.memo(function(){return d.jsxs("g",{children:[d.jsx("circle",{r:Mt,fill:Xt.surround}),Eu.map((o,s)=>{const c=s*18-9,f=s*18+9,h=s%2===0;return d.jsxs("g",{children:[vw.map(({r0:g,r1:y,scoring:b,name:m})=>d.jsx("path",{d:yw(g,y,c,f),fill:b?h?Xt.red:Xt.green:h?Xt.black:Xt.cream,stroke:Xt.wire,strokeWidth:.05},`${m}${g}`)),d.jsx("text",{x:Fh(s*18).x,y:Fh(s*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:o})]},o)}),d.jsx("circle",{r:ne.outerBull,fill:Xt.green,stroke:Xt.wire,strokeWidth:.05}),d.jsx("circle",{r:ne.innerBull,fill:Xt.red,stroke:Xt.wire,strokeWidth:.05})]})}),Sw=({darts:i,aim:o,onThrow:s,dartsDimmed:c,disabled:f})=>{const h=w.useRef(null),g=w.useCallback(b=>{if(f||!s||!h.current)return;const m=h.current.getScreenCTM();if(!m)return;const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.inverse());Math.abs(v.x)>Mt||Math.abs(v.y)>Mt||s(v.x,v.y)},[f,s]),y=w.useMemo(()=>o?sm(o):null,[o]);return d.jsx("svg",{ref:h,"data-testid":"dartboard","data-board-radius-cm":Mt,viewBox:`${-Mt} ${-Mt} ${2*Mt} ${2*Mt}`,onClick:g,style:{touchAction:"manipulation",display:"block",width:"100%",height:"100%",minWidth:0,minHeight:0},role:"img","aria-label":"Dartboard",children:d.jsxs("g",{style:{cursor:f?"default":"crosshair"},children:[d.jsx("rect",{x:-Mt,y:-Mt,width:2*Mt,height:2*Mt,fill:"transparent"}),d.jsx(ww,{}),y&&o&&d.jsxs("g",{"data-testid":"aim-marker","aria-label":`Aiming at ${fa(o)}`,children:[d.jsx("circle",{cx:y.x,cy:y.y,r:.9,fill:"none",stroke:"#facc15",strokeWidth:.18}),d.jsx("path",{d:`M${y.x-1.4} ${y.y} H${y.x+1.4} M${y.x} ${y.y-1.4} V${y.y+1.4}`,stroke:"#facc15",strokeWidth:.12})]}),d.jsx("g",{"data-testid":"board-darts","data-dimmed":c?"true":void 0,opacity:c?.45:void 0,children:i.map((b,m)=>{const v=m===i.length-1;return d.jsx("g",{"data-testid":"dart-marker","data-label":b.label,children:d.jsx("circle",{cx:b.x,cy:b.y,r:v?.55:.45,fill:v?"#3b82f6":"#60a5fa",stroke:"#ffffff",strokeWidth:.15})},b.id)})})]})})},Qa=[20,19,18,17,16,15,Be],cm=3,zw=3;function Ew(i){return i.multiplier===0?null:Qa.includes(i.segment)?i.segment:null}function jw(){return Object.fromEntries(Qa.map(i=>[i,0]))}function bo(i,o){return i.marks[o]>=cm}function kw(i){return Qa.every(o=>bo(i,o))}function um(i,o,s){return i.some((c,f)=>f!==o&&!bo(c,s))}function iu(i,o){return i.every(s=>bo(s,o))}function Tw(i,o,s){const c=i[o];c.darts+=1;const f=Ew(s);if(f===null)return{target:f,hit:0,marks:0,points:0};const h=s.multiplier,g=Math.min(h,cm-c.marks[f]);c.marks[f]+=g;const y=h-g,b=y>0&&um(i,o,f),m=b?y*f:0,v=g+(b?y:0);return c.points+=m,c.marksCounted+=v,{target:f,hit:h,marks:v,points:m}}function Aw(i,o){const s=i[o];return kw(s)&&i.every((c,f)=>f===o||s.points>=c.points)}function Rw(i,o){const s=Math.max(1,i),c=Array.from({length:s},()=>({marks:jw(),points:0,darts:0,marksCounted:0}));let f=null;const h=o.map((m,v)=>{const S=v%s,E={player:S,darts:[],marks:0,points:0,over:f!==null};for(const k of m){if(E.over)break;const T=Tw(c,S,k);E.darts.push(T),E.marks+=T.marks,E.points+=T.points,Aw(c,S)&&(f=S,E.over=!0),E.darts.length>=zw&&(E.over=!0)}return E});let g=-1;h.forEach((m,v)=>{m.darts.length>0&&(g=v)});const y=h[g],b=y&&!y.over?y.player:(g+1)%s;return{players:c,visits:h,current:b,winner:f,finished:f!==null}}function ku(i){return i.darts>0?i.marksCounted/i.darts*3:null}function Gc(i){return i===Be?{segment:Be,multiplier:2}:{segment:i,multiplier:3}}function Mw(i,o){const s=i.players[o];if(!s)return Gc(20);const c=Qa.find(h=>!bo(s,h));if(c!==void 0)return Gc(c);const f=Qa.find(h=>um(i.players,o,h));return Gc(f??20)}function Dw(i){return["","/","X","Ⓧ"][Math.min(Math.max(i,0),3)]}function dm(i){return i===Be?"Bull":String(i)}const Cw=3;function Ih(i){return i.multiplier===2}function Ow(i,o){let s=i.start,c=!i.doubleIn,f=!1;const h=[];for(const g of o){const y=s,b=c,m={remainingBefore:y,remainingAfter:y,scored:0,bust:!1,checkout:!1,over:f,remainingBeforeDart:[],openBeforeDart:[]};for(const v of g){if(m.over)break;m.remainingBeforeDart.push(s),m.openBeforeDart.push(c),!c&&Ih(v)&&(c=!0);const S=c?v.segment*v.multiplier:0,E=s-S;(i.doubleOut?E<0||E===1||E===0&&!Ih(v):E<0)?(s=y,c=b,m.bust=!0,m.over=!0):(s=E,s===0&&(m.checkout=!0,m.over=!0,f=!0)),m.remainingBeforeDart.length>=Cw&&(m.over=!0)}m.remainingAfter=s,m.scored=y-s,h.push(m)}return{remaining:s,opened:c,visits:h,finished:f}}function oo(i){return i===50||i>=2&&i<=40&&i%2===0}function Nw(i){const o=i.segment;return o===Be?4:o===20||o===16?0:o===18||o===12||o===10||o===8?1:o===14||o===6||o===4?2:3}function $w(i){return i.multiplier===3&&i.segment>=19?0:i.multiplier===3&&i.segment>=10?1.5:i.multiplier===1&&i.segment<=20?2:i.segment===Be&&i.multiplier===1?3:4}const lu=[...[20,19,18,17,16,15,14,13,12,11,10].map(i=>({segment:i,multiplier:3})),...Array.from({length:20},(i,o)=>({segment:20-o,multiplier:1})),{segment:Be,multiplier:1},...[9,8,7,6,5,4,3,2,1].map(i=>({segment:i,multiplier:3})),{segment:Be,multiplier:2}],so=i=>i.segment*i.multiplier;function fm(i,o){if(o<1)return null;if(oo(i))return[i===50?{segment:Be,multiplier:2}:{segment:i/2,multiplier:2}];if(o===1)return null;let s=null;for(const c of lu){const f=i-so(c);if(!oo(f))continue;const h=f===50?{segment:Be,multiplier:2}:{segment:f/2,multiplier:2},g=$w(c)+Nw(h);(!s||g<s.cost)&&(s={route:[c,h],cost:g})}if(s)return s.route;if(o>=3)for(const c of lu){const f=i-so(c);if(f<2)continue;const h=fm(f,2);if(h&&h.length===2)return[c,...h]}return null}function pm(i,o){return i<2||i>170?null:fm(i,Math.min(Math.max(o,0),3))}const Uw={segment:20,multiplier:3};function _w(i,o,s){if(!s)return{segment:20,multiplier:2};const c=pm(i,o);if(c)return c[0];if(i<=60){const f=lu.find(h=>so(h)<i&&oo(i-so(h)));if(f)return f}return Uw}const yn=3;function Xc(i,o=s=>s.arrows.length>=yn){if(!i)return null;const s=i.ends,c=co(i)?.end;if(c&&!o(c))return c;const f=c?s.indexOf(c):-1;return s.slice(f+1).find(h=>h.arrows.length===0)??null}function co(i){if(!i)return null;for(let o=i.ends.length-1;o>=0;o--){const s=i.ends[o],c=s.arrows[s.arrows.length-1];if(c)return{end:s,arrow:c}}return null}function Al(i){if(i.dart)return{segment:i.dart.segment,multiplier:i.dart.multiplier};const{segment:o,multiplier:s}=ju(i.x,i.y);return{segment:o,multiplier:s}}const Bw={mode:"practice"};function Lw(i){return[...i.ends].sort((o,s)=>o.endNumber-s.endNumber)}function ha(i){const o=i?.game??Bw,s=i?Lw(i):[];if(o.mode==="cricket"){const m=o.players.length>0?o.players:["You"],v=s.filter(B=>B.arrows.length>0),S=Rw(m.length,v.map(B=>B.arrows.map(Al))),E=new Map(v.map((B,X)=>[B.id,S.visits[X]])),k=B=>E.get(B.id)?.over??!1,T=Xc(i,k),O=new Map;for(const B of v){const X=E.get(B.id);O.set(B.id,{player:X.player,scored:X.points,marks:X.marks})}T&&T.arrows.length===0&&O.set(T.id,{player:S.current,scored:0,marks:0});const D=S.visits[S.visits.length-1],_=D&&!D.over?v.length-1:v.length,U=Mw(S,S.current);return{config:o,outcomes:O,isOver:k,next:T,dartsLeft:yn-(T?.arrows.length??0),x01:null,cricket:{state:S,players:m,current:S.current,turn:_,aim:U,aimKey:`${i?.id??""}:${_}:${S.current}:${fa(U)}`},finished:S.finished}}if(o.mode!=="x01"){const m=S=>S.arrows.length>=yn,v=Xc(i,m);return{config:o,outcomes:new Map(s.map(S=>[S.id,{scored:S.arrows.reduce((E,k)=>E+k.score,0)}])),isOver:m,next:v,dartsLeft:yn-(v?.arrows.length??0),x01:null,cricket:null,finished:!1}}const c=Ow(o,s.map(m=>m.arrows.map(Al))),f=new Map(s.map((m,v)=>[m.id,c.visits[v]])),h=m=>f.get(m.id)?.over??!1,g=Xc(i,h),y=yn-(g?.arrows.length??0),b=new Map;for(const m of s){const v=f.get(m.id);b.set(m.id,{scored:v.scored,remainingBefore:v.remainingBefore,remainingAfter:v.remainingAfter,bust:v.bust,checkout:v.checkout})}return{config:o,outcomes:b,isOver:h,next:g,dartsLeft:y,x01:{state:c,remaining:c.remaining,checkout:c.opened?pm(c.remaining,y):null,aim:_w(c.remaining,y,c.opened)},cricket:null,finished:c.finished}}function uo(i){return i.mode==="cricket"?"Cricket":i.mode!=="x01"?"Free practice":`${i.start}${i.doubleIn?" double-in":""}`}const Qc=(i,o)=>o>0?i/o:null;function hm(i){const o=i.game;return o?.mode!=="cricket"||o.players.length!==1?null:ha(i).finished?i.ends.reduce((s,c)=>s+c.arrows.length,0):null}function Hw(i,o){return i.segment===o.segment&&i.multiplier===o.multiplier}function Yw(i){return i?.player??0}function Tu(i){let o=0,s=0,c=0,f=0,h=0,g=0,y=0,b=null;const m={aimed:0,hit:0},v={aimed:0,hit:0},S={count:0,ton80:0,ton40:0,ton:0},E=new Map;let k=0;const T={games:0,won:0,soloClosed:0,soloBest:null,darts:0,marks:0};for(const D of i){const _=ha(D),U=[...D.ends].filter(q=>q.arrows.length>0&&Yw(_.outcomes.get(q.id)??q.visit)===0).sort((q,Q)=>q.endNumber-Q.endNumber);if(U.length===0)continue;k+=1;const B=_.x01,X=B?.state.visits??[],V=[...D.ends].sort((q,Q)=>q.endNumber-Q.endNumber);if(_.cricket){const q=_.cricket.state.players[0],Q=hm(D);_.cricket.players.length>1?(T.games+=1,_.cricket.state.winner===0&&(T.won+=1)):Q!==null&&(T.soloClosed+=1,T.soloBest=Math.min(T.soloBest??Q,Q)),T.darts+=q.darts,T.marks+=q.marksCounted}U.forEach((q,Q)=>{const ee=_.outcomes.get(q.id),te=ee?.scored??q.arrows.reduce((me,de)=>me+de.score,0);if(o+=q.arrows.length,_.cricket||(s+=q.arrows.length,c+=te,S.count+=1,te===180?S.ton80+=1:te>=140?S.ton40+=1:te>=100&&(S.ton+=1)),B){Q<3&&(f+=q.arrows.length,h+=te),ee?.checkout&&(g+=1,b=Math.max(b??0,te));const me=X[V.indexOf(q)];q.arrows.forEach((de,je)=>{const oe=me?.remainingBeforeDart[je],ke=me?.openBeforeDart[je];oe!==void 0&&ke&&D.game?.mode==="x01"&&D.game.doubleOut&&oo(oe)&&(y+=1)})}for(const me of q.arrows){const de=me.dart?.aim;if(!de)continue;const je=Hw(Al(me),de);de.multiplier===2?(m.aimed+=1,je&&(m.hit+=1)):de.multiplier===3&&(v.aimed+=1,je&&(v.hit+=1));const oe=fa(de),ke=sm(de),P=E.get(oe)??{offsets:[],hits:0};P.offsets.push({x:me.x-ke.x,y:me.y-ke.y}),je&&(P.hits+=1),E.set(oe,P)}})}const O=[...E.entries()].map(([D,{offsets:_,hits:U}])=>{const B=mb(_.map((X,V)=>({id:String(V),x:X.x,y:X.y,score:0,isX:!1,isMiss:!1,timestamp:V})));return{aim:D,darts:_.length,offsets:_,meanRadius:B.meanRadius,cep:B.cep,radialStdDev:B.radialStdDev,extremeSpread:B.extremeSpread,bias:{x:B.centroid.x,y:B.centroid.y},hits:U}}).sort((D,_)=>_.darts-D.darts||D.aim.localeCompare(_.aim));return{sessions:k,darts:o,scoringDarts:s,points:c,threeDartAverage:s>0?c/s*3:null,firstNineAverage:f>0?h/f*3:null,legsWon:g,dartsAtDouble:y,checkoutPercent:Qc(g,y),highestCheckout:b,doubles:{...m,rate:Qc(m.hit,m.aimed)},trebles:{...v,rate:Qc(v.hit,v.aimed)},visits:S,grouping:O,cricket:{...T,mpr:ku({darts:T.darts,marksCounted:T.marks})}}}function qw(i,o){return o<3?"Not enough darts":i<=1.5?"Excellent":i<=2.5?"Good":i<=4?"Fair":"Wide"}function Gw(i){const o=[];return Math.abs(i.y)>=.05&&o.push(`${Math.abs(i.y).toFixed(1)} cm ${i.y>0?"low":"high"}`),Math.abs(i.x)>=.05&&o.push(`${Math.abs(i.x).toFixed(1)} cm ${i.x>0?"right":"left"}`),o.length>0?o.join(", "):"centred"}const Xw=i=>i.ends.reduce((o,s)=>o+s.arrows.length,0),rt=(i,o)=>`${i} ${o}${i===1?"":"s"}`;function Au(i){return i===null?"–":i.toFixed(2)}function Qw(i){const o=ha(i),s=Xw(i);if(o.cricket){const{state:f,players:h}=o.cricket;if(h.length===1)return f.finished?`Closed out in ${rt(s,"dart")}`:`Not finished · ${rt(s,"dart")}`;const g=`MPR ${Au(ku(f.players[0]))}`;return f.winner===null?`Not finished · ${g}`:`${h[f.winner]} won · ${g}`}if(o.x01)return o.finished?`Leg won in ${rt(s,"dart")}`:`Not finished · ${o.x01.remaining} left`;const c=Tu([i]).threeDartAverage;return`${rt(s,"dart")} · average ${c===null?"–":c.toFixed(2)}`}function Vw(i,o){return o===void 0?null:o===null?`First game: your personal best is ${rt(i,"dart")}`:i<o?`New personal best! (was ${rt(o,"dart")})`:`Personal best: ${rt(o,"dart")}`}function Zw(i,o=null){let s=null;for(const c of i){if(c.id===o)continue;const f=hm(c);f!==null&&(s===null||f<s)&&(s=f)}return s}const mm=po.playerNamesKey,e0=["#14532d","#1d4ed8","#b45309","#7e22ce"];function xt(i){return e0[i%e0.length]}function Ru(i,o=""){return i>0?`Player ${i+1}`:o.trim().slice(0,go).trim()||"You"}function xm(i,o,s=""){return Array.from({length:o},(c,f)=>(i[f]??"").trim().slice(0,go)||Ru(f,s))}function Kw(i=""){const o=gm();return i.trim()&&(o[0]=Ru(0,i)),o}function gm(){let i=null;try{i=JSON.parse(localStorage.getItem(mm)??"null")}catch{i=null}const o=Array.isArray(i)?i.map(s=>typeof s=="string"?s:""):[];return xm(o,Cl)}function Jw(i){const o=gm();i.forEach((s,c)=>{c<Cl&&(o[c]=s)});try{localStorage.setItem(mm,JSON.stringify(o))}catch{}}const bm=u.table`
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
`,ym=({marks:i,color:o})=>i<=0?null:d.jsxs("svg",{viewBox:"-10 -10 20 20",role:"img","aria-label":Dw(i),style:{display:"block",margin:"0 auto",width:"var(--cs-mark, 18px)",height:"var(--cs-mark, 18px)"},children:[d.jsx("path",{d:i>=2?"M-5.5 -5.5 L5.5 5.5 M5.5 -5.5 L-5.5 5.5":"M-5.5 5.5 L5.5 -5.5",stroke:o,strokeWidth:2.4,strokeLinecap:"round",fill:"none"}),i>=3&&d.jsx("circle",{r:8.5,stroke:o,strokeWidth:2,fill:"none"})]}),Pw=u(bm)`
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
`,Ww=({state:i,players:o,current:s,testId:c="cricket-scoreboard"})=>{const f=o.length===1,h=g=>g===s?{background:`${xt(g)}14`}:void 0;return d.jsxs(Pw,{"data-testid":c,"data-layout":"rows",children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{scope:"col","aria-label":"Player"}),Qa.map(g=>d.jsx("th",{scope:"col","data-dead":iu(i.players,g),children:dm(g)},g)),!f&&d.jsx("th",{scope:"col",children:"Pts"})]})}),d.jsx("tbody",{children:i.players.map((g,y)=>d.jsxs("tr",{children:[d.jsx("th",{scope:"row",title:o[y],"data-testid":"cricket-player","data-current":y===s,style:y===s?{background:xt(y),color:"#ffffff"}:{color:xt(y)},children:o[y]}),Qa.map(b=>d.jsx("td",{"data-testid":`cricket-marks-${b}-${y}`,"data-marks":g.marks[b],"data-dead":iu(i.players,b),style:h(y),children:d.jsx(ym,{marks:g.marks[b],color:xt(y)})},b)),!f&&d.jsx("td",{className:"points","data-testid":`cricket-points-${y}`,style:h(y),children:g.points})]},y))})]})},vm=i=>{if(i.rows)return d.jsx(Ww,{...i});const{state:o,players:s,current:c,totals:f=!1,testId:h="cricket-scoreboard"}=i,g=s.length===1,y=b=>b===c?{background:`${xt(b)}14`}:void 0;return d.jsxs(bm,{"data-testid":h,children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{scope:"col","aria-label":"Target"}),s.map((b,m)=>d.jsx("th",{scope:"col",title:b,"data-testid":"cricket-player","data-current":m===c,style:m===c?{background:xt(m),color:"#ffffff"}:{color:xt(m)},children:b},m))]})}),d.jsx("tbody",{children:Qa.map(b=>d.jsxs("tr",{"data-dead":iu(o.players,b),children:[d.jsx("th",{scope:"row",children:dm(b)}),o.players.map((m,v)=>d.jsx("td",{"data-testid":`cricket-marks-${b}-${v}`,"data-marks":m.marks[b],style:y(v),children:d.jsx(ym,{marks:m.marks[b],color:xt(v)})},v))]},b))}),(!g||f)&&d.jsxs("tfoot",{children:[!g&&d.jsxs("tr",{children:[d.jsx("th",{scope:"row",children:"Pts"}),o.players.map((b,m)=>d.jsx("td",{"data-testid":`cricket-points-${m}`,style:y(m),children:b.points},m))]}),f&&d.jsxs(d.Fragment,{children:[d.jsxs("tr",{className:"minor",children:[d.jsx("th",{scope:"row",children:"Darts"}),o.players.map((b,m)=>d.jsx("td",{"data-testid":`cricket-darts-${m}`,children:b.darts},m))]}),d.jsxs("tr",{className:"minor",children:[d.jsx("th",{scope:"row",children:"MPR"}),o.players.map((b,m)=>d.jsx("td",{"data-testid":`cricket-mpr-${m}`,children:Au(ku(b))},m))]})]})]})]})},Fw=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,Iw=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`,e6=u.h2`
  margin: 0;
  font-size: 16px;
  color: #1f2937;
`,Vc=u.div`
  display: flex;
  gap: 6px;
`,t6=u.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
`,fi=u.button`
  flex: 1;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid ${i=>i.$active?"#14532d":"#d1d5db"};
  background: ${i=>i.$active?"#14532d":"#f9fafb"};
  color: ${i=>i.$active?"#ffffff":"#1f2937"};
  cursor: pointer;
`,a6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,n6=u.div`
  font-size: 22px;
  font-weight: 800;
  color: #14532d;
`,i6=[{value:1,label:"Single"},{value:2,label:"Double"},{value:3,label:"Treble"}],t0=({title:i,initial:o,allowMiss:s,onPick:c,onClose:f,testId:h})=>{const[g,y]=w.useState(o.segment||20),[b,m]=w.useState(o.multiplier||1),v={segment:g,multiplier:g===Be&&b===3?2:b};return d.jsx(Fw,{onClick:f,"data-testid":h,children:d.jsxs(Iw,{onClick:S=>S.stopPropagation(),children:[d.jsx(e6,{children:i}),d.jsx(Vc,{children:i6.map(S=>d.jsx(fi,{$active:v.multiplier===S.value,disabled:g===Be&&S.value===3,onClick:()=>m(S.value),"data-testid":`pick-multiplier-${S.value}`,children:S.label},S.value))}),d.jsx(t6,{children:Array.from({length:20},(S,E)=>E+1).map(S=>d.jsx(fi,{$active:g===S,onClick:()=>y(S),"data-testid":`pick-segment-${S}`,children:S},S))}),d.jsxs(Vc,{children:[d.jsx(fi,{$active:g===Be,onClick:()=>y(Be),"data-testid":"pick-segment-25",children:"Bull (25 / 50)"}),s&&d.jsx(fi,{onClick:()=>c({segment:0,multiplier:0}),"data-testid":"pick-miss",children:"Miss"})]}),d.jsxs(a6,{children:[d.jsx(n6,{"data-testid":"pick-preview",children:fa(v)}),d.jsxs(Vc,{children:[d.jsx(fi,{onClick:f,children:"Cancel"}),d.jsx(fi,{$active:!0,onClick:()=>c(v),"data-testid":"pick-confirm",children:"OK"})]})]})]})})},l6=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,r6=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow: auto;
`,o6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`,s6=u.h2`
  margin: 0;
  font-size: 18px;
  color: #14532d;
`,c6=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,u6=u.div`
  display: flex;
  gap: 16px;
  font-size: 13px;

  a {
    color: #6b7280;
  }
`,d6=({onClose:i})=>d.jsx(l6,{onClick:i,"data-testid":"darts-menu",children:d.jsxs(r6,{onClick:o=>o.stopPropagation(),children:[d.jsxs(o6,{children:[d.jsx(s6,{children:"Darts"}),d.jsx(c6,{onClick:i,"aria-label":"Close","data-testid":"darts-menu-close",children:"×"})]}),d.jsx(K0,{}),d.jsxs(u6,{children:[d.jsx("a",{href:ua("/about/"),"data-testid":"about-link",children:"About"}),d.jsx("a",{href:ua("/../archery/"),"data-testid":"archery-link",children:"Archery app"})]})]})}),f6=200;async function wm(i){const o=[];for(let s=1;;s++){const{sessions:c,pagination:f}=await i.getSessions({page:s,limit:f6});if(o.push(...c),c.length===0||s>=f.totalPages)return o}}async function p6(i){const o=await wm(i);return Promise.all(o.map(async s=>await i.getSession(s.id)))}async function h6(i,o){const s=(await wm(i)).filter(f=>f.id!==o&&f.isComplete&&f.game?.mode==="cricket"&&f.game.players.length===1),c=await Promise.all(s.map(async f=>await i.getSession(f.id)));return Zw(c,o)}const Ie="#14532d",m6=uu`
  #root {
    width: 100%;
  }
`,x6=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 80px;
  min-height: 100vh;
  background: #f8f9fa;
`,ma=u.div`
  width: 100%;
  max-width: 820px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`,gn=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`,Mu=u.h1`
  margin: 0;
  font-size: 20px;
  color: ${Ie};
`,Vt=u.div`
  font-size: 13px;
  color: #6b7280;
`,da=u.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${i=>i.$variant==="primary"?Ie:i.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${i=>i.$variant==="primary"?Ie:i.$variant==="danger"?"#ef4444":"#ffffff"};
  color: ${i=>i.$variant?"#ffffff":"#1f2937"};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,g6=u.span`
  min-width: 44px;
  text-align: center;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 600;
  background: ${i=>i.$empty?"#f3f4f6":"#dcfce7"};
  color: ${i=>i.$empty?"#9ca3af":Ie};
`,b6=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 8px;
`,y6=u.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 14px;
  width: min(640px, 100%);
  max-height: 94vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,v6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,w6=u.h2`
  margin: 0;
  font-size: 18px;
  color: ${Ie};
`,S6=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,z6=u.div`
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
`,E6=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`,j6=u.div`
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
`,k6=u.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`,Wr=u.p`
  margin: 0;
  font-size: 12px;
  color: #6b7280;
`,T6=u.ol`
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
`,A6=u.h3`
  margin: 0;
  font-size: 15px;
  color: ${Ie};
`,R6=10,a0=(i,o=1)=>i===null?"–":i.toFixed(o),Zc=i=>i===null?"–":`${(i*100).toFixed(1)}%`,Rt=({label:i,value:o,testId:s})=>d.jsxs(j6,{"data-testid":s,children:[d.jsx("div",{className:"value",children:o}),d.jsx("div",{className:"label",children:i})]}),M6=({group:i})=>d.jsxs("svg",{viewBox:"-6 -6 12 12",width:180,height:180,"data-testid":"grouping-scatter",style:{background:"#f3f4f6",borderRadius:8},children:[d.jsx("circle",{r:i.cep,fill:"rgba(20, 83, 45, 0.15)"}),d.jsx("path",{d:"M-6 0 H6 M0 -6 V6",stroke:"#9ca3af",strokeWidth:.05}),i.offsets.map((s,c)=>d.jsx("circle",{cx:Math.max(-6,Math.min(6,s.x)),cy:Math.max(-6,Math.min(6,s.y)),r:.22,fill:"#3b82f6","data-testid":"grouping-dart"},c)),d.jsx("circle",{cx:i.bias.x,cy:i.bias.y,r:.35,fill:"none",stroke:"#dc2626",strokeWidth:.12})]});function D6(i,o){if(o==="all")return!0;const s=i.game??{mode:"practice"};return o==="practice"?s.mode==="practice":o==="cricket"?s.mode==="cricket":s.mode==="x01"&&String(s.start)===o}const C6=({onClose:i})=>{const[o,s]=w.useState(null),[c,f]=w.useState("all"),[h,g]=w.useState(0),[y,b]=w.useState(null),m=Dl().profile?.displayName.trim();w.useEffect(()=>{p6(ho()).then(s,k=>{s([])})},[]);const v=w.useMemo(()=>(o??[]).filter(k=>k.arrowCount>0&&D6(k,c)).slice(0,h||void 0),[o,c,h]),S=w.useMemo(()=>Tu(v),[v]),E=S.grouping.find(k=>k.aim===y)??S.grouping[0]??null;return d.jsx(b6,{onClick:i,"data-testid":"darts-stats",children:d.jsxs(y6,{onClick:k=>k.stopPropagation(),children:[d.jsxs(v6,{children:[d.jsx(w6,{"data-testid":"stats-title",children:m?`${m}'s stats`:"Stats"}),d.jsx(S6,{onClick:i,"aria-label":"Close","data-testid":"stats-close",children:"×"})]}),d.jsxs(z6,{children:[d.jsxs("select",{value:c,onChange:k=>f(k.target.value),"data-testid":"stats-game-filter","aria-label":"Game",children:[d.jsx("option",{value:"all",children:"All games"}),d.jsx("option",{value:"practice",children:"Free practice"}),d.jsx("option",{value:"501",children:"501"}),d.jsx("option",{value:"301",children:"301"}),d.jsx("option",{value:"cricket",children:"Cricket"})]}),d.jsxs("select",{value:h,onChange:k=>g(Number(k.target.value)),"data-testid":"stats-range-filter","aria-label":"Sessions",children:[d.jsx("option",{value:0,children:"All sessions"}),d.jsx("option",{value:1,children:"Last session"}),d.jsx("option",{value:5,children:"Last 5 sessions"}),d.jsx("option",{value:10,children:"Last 10 sessions"})]})]}),o===null?d.jsx(Wr,{children:"Loading…"}):d.jsxs(d.Fragment,{children:[d.jsxs(Wr,{"data-testid":"stats-scope",children:[S.sessions," session",S.sessions===1?"":"s"," ·"," ",S.darts," darts"]}),d.jsxs(E6,{children:[d.jsx(Rt,{label:"3-dart average",value:a0(S.threeDartAverage,2),testId:"stat-3da"}),d.jsx(Rt,{label:"First 9 average (x01)",value:a0(S.firstNineAverage,2),testId:"stat-first9"}),d.jsx(Rt,{label:`Checkout % (${S.legsWon}/${S.dartsAtDouble} darts at double)`,value:Zc(S.checkoutPercent),testId:"stat-checkout"}),d.jsx(Rt,{label:"Highest checkout",value:S.highestCheckout===null?"–":String(S.highestCheckout),testId:"stat-high-checkout"}),d.jsx(Rt,{label:`Doubles hit (${S.doubles.hit}/${S.doubles.aimed} aimed)`,value:Zc(S.doubles.rate),testId:"stat-doubles"}),d.jsx(Rt,{label:`Trebles hit (${S.trebles.hit}/${S.trebles.aimed} aimed)`,value:Zc(S.trebles.rate),testId:"stat-trebles"}),d.jsx(Rt,{label:"180s",value:String(S.visits.ton80),testId:"stat-180"}),d.jsx(Rt,{label:"140+",value:String(S.visits.ton40),testId:"stat-140"}),d.jsx(Rt,{label:"100+",value:String(S.visits.ton),testId:"stat-100"}),d.jsx(Rt,{label:"MPR (cricket)",value:Au(S.cricket.mpr),testId:"stat-mpr"}),d.jsx(Rt,{label:`Cricket games won with friends (of ${S.cricket.games})`,value:String(S.cricket.won),testId:"stat-cricket-won"}),d.jsx(Rt,{label:`Solo cricket best (${rt(S.cricket.soloClosed,"game")} closed out)`,value:S.cricket.soloBest===null?"–":rt(S.cricket.soloBest,"dart"),testId:"stat-cricket-solo-best"})]}),E?d.jsxs(k6,{"data-testid":"grouping",children:[d.jsx(M6,{group:E}),d.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[d.jsxs("label",{children:["Aimed at"," ",d.jsx("select",{value:E.aim,onChange:k=>b(k.target.value),"data-testid":"grouping-aim",children:S.grouping.map(k=>d.jsxs("option",{value:k.aim,children:[k.aim," (",k.darts,")"]},k.aim))})]}),d.jsx("strong",{"data-testid":"grouping-assessment",children:qw(E.meanRadius,E.darts)}),d.jsxs("span",{"data-testid":"grouping-bias",children:["Bias: ",Gw(E.bias)]}),d.jsxs("span",{"data-testid":"grouping-hits",children:["In the bed: ",E.hits,"/",E.darts]}),d.jsxs("span",{children:["Mean radius ",E.meanRadius.toFixed(1)," cm"]}),d.jsxs("span",{children:["CEP ",E.cep.toFixed(1)," cm"]}),d.jsxs("span",{children:["Radial SD ",E.radialStdDev.toFixed(1)," cm"]}),d.jsxs("span",{children:["Extreme spread ",E.extremeSpread.toFixed(1)," cm"]})]})]}):d.jsx(Wr,{children:"Grouping needs darts with an aim point."}),v.length>0&&d.jsxs(d.Fragment,{children:[d.jsx(A6,{children:"Recent games"}),d.jsx(T6,{"data-testid":"recent-games",children:v.slice(0,R6).map(k=>d.jsxs("li",{"data-testid":"recent-game",children:[d.jsx("span",{className:"date",children:new Date(k.startTime).toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}),d.jsxs("span",{className:"game",children:[uo(k.game??{mode:"practice"}),k.game?.mode==="cricket"&&k.game.players.length>1&&` (${k.game.players.join(", ")})`]}),d.jsx("span",{className:"result","data-testid":"recent-game-result",children:Qw(k)})]},k.id))})]}),d.jsx(Wr,{children:"Only your darts count (player 1 in a game with friends). Cricket darts count for the hit rates and grouping, not the 3-dart average; MPR is the marks that closed or scored per three darts. Busted visits count as darts thrown that score 0. Checkout % = legs won / darts thrown at a double on a one-dart finish (2–40 even, or the bull). Grouping uses each dart's offset from the middle of the bed it was aimed at; the red ring is the bias and the shaded disc the CEP (half the darts). The assessment thresholds are provisional."})]})]})})},O6=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,N6=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px 16px;
  width: min(460px, 100%);
  max-height: calc(100dvh - 24px);
  overflow: auto;
`,$6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,U6=u.h2`
  margin: 0;
  font-size: 18px;
  color: ${Ie};
`,_6=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,B6=u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0;

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`,L6=u.button`
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 2px solid ${i=>i.$active?Ie:"#e5e7eb"};
  background: ${i=>i.$active?"#f0fdf4":"#ffffff"};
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
`,H6=u.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`,Y6=u.p`
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.4;
  color: #374151;
  background: #f9fafb;
  border-radius: 8px;
  padding: 8px 10px;
`,q6=u.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
`,G6=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #374151;
`,X6=u.button`
  width: 38px;
  height: 36px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid ${i=>i.$active?Ie:"#d1d5db"};
  background: ${i=>i.$active?Ie:"#ffffff"};
  color: ${i=>i.$active?"#ffffff":"#1f2937"};
`,Q6=u.div`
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
`,V6=u.p`
  margin: 0 0 10px;
  font-size: 13px;
  color: #92400e;
`,Z6=[{id:"practice",name:"Free practice",about:"Throw at an aim point of your choice"},{id:"501",name:"501",about:"Double-out"},{id:"301",name:"301",about:"Double-out; double-in optional"},{id:"cricket",name:"Cricket",about:"20 to 15 and the bull; 1–4 players"}],K6=({onStart:i,onClose:o,current:s,dartsInProgress:c})=>{const[f,h]=w.useState(s.mode==="x01"?s.start===501?"501":"301":s.mode),[g,y]=w.useState(s.mode==="x01"&&s.doubleIn),b=Dl().profile?.displayName??"",[m,v]=w.useState(()=>Kw(b)),[S,E]=w.useState(s.mode==="cricket"?s.players.length:2),k=()=>{if(f==="practice")i({mode:"practice"});else if(f==="cricket"){const T=xm(m,S,b);Jw(T),i({mode:"cricket",players:T})}else i({mode:"x01",start:f==="501"?501:301,doubleIn:f==="301"&&g,doubleOut:!0})};return d.jsx(O6,{onClick:o,children:d.jsxs(N6,{onClick:T=>T.stopPropagation(),role:"dialog","aria-label":"Choose a game","data-testid":"game-setup",children:[d.jsxs($6,{children:[d.jsx(U6,{children:"Choose a game"}),d.jsx(_6,{onClick:o,"aria-label":"Close","data-testid":"game-setup-close",children:"×"})]}),d.jsx(B6,{children:Z6.map(T=>d.jsxs(L6,{$active:f===T.id,onClick:()=>h(T.id),"data-testid":`game-${T.id}`,children:[d.jsx("strong",{children:T.name}),d.jsx("span",{children:T.about})]},T.id))}),f==="301"&&d.jsxs(H6,{children:[d.jsx("input",{type:"checkbox",checked:g,onChange:T=>y(T.target.checked),"data-testid":"game-double-in"}),"Double-in (points count from the first double)"]}),f==="cricket"&&d.jsxs(d.Fragment,{children:[d.jsxs(Y6,{"data-testid":"cricket-rules",children:[d.jsx("strong",{children:"How to play:"})," hit 20 to 15 and the bull three times each to close them (a double counts 2, a treble 3; the outer bull 1, the bullseye 2). Once you have closed a number, more hits on it score its value until everyone has closed it. Close everything with the most points to win. Solo: close everything in as few darts as you can."]}),d.jsxs(q6,{children:[d.jsxs(G6,{role:"group","aria-label":"Players",children:["Players",Array.from({length:Cl},(T,O)=>O+1).map(T=>d.jsx(X6,{$active:S===T,"aria-pressed":S===T,onClick:()=>E(T),"data-testid":`players-${T}`,children:T},T))]}),d.jsx(Q6,{children:Array.from({length:S},(T,O)=>d.jsx("input",{value:m[O]??"",placeholder:Ru(O,b),maxLength:go,"aria-label":`Player ${O+1} name`,onChange:D=>v(_=>_.map((U,B)=>B===O?D.target.value:U)),"data-testid":`player-name-${O}`},O))}),d.jsx(Vt,{children:"Player 1 is you: only your darts count in your stats."})]})]}),c>0&&d.jsxs(V6,{"data-testid":"game-switch-note",children:["The game in progress (",c," dart",c===1?"":"s",") is saved and finished first."]}),d.jsx(da,{$variant:"primary",onClick:k,"data-testid":"game-start",style:{width:"100%"},children:"Start"})]})})};function n0(i,o,s,c){const f=s.segment*s.multiplier;return{x:i,y:o,score:f,isX:!1,isMiss:s.multiplier===0,timestamp:c,dart:s}}function J6(i,o){let s=Promise.resolve(),c=null;const f=U=>{c=U,o.onSession(U)},h=async U=>await i.getSession(U),g=async U=>{try{return await h(U)}catch(B){if(B instanceof xb&&B.status===404)return null;throw B}},y=async U=>{let B=await h(U);const X=ha(B);let V=!1;for(const q of B.ends){const Q=X.outcomes.get(q.id);Q&&JSON.stringify(Q)!==JSON.stringify(q.visit)&&(await i.updateEnd(U,q.id,{visit:Q}),V=!0)}return X.finished&&!B.isComplete&&(await i.updateSession(U,{isComplete:!0,endTime:Date.now()}),V=!0),V&&(B=await h(U)),B},b=async U=>U.isComplete?ha(U).finished?(await i.updateSession(U.id,{isComplete:!1}),!0):!1:!0,m=U=>{const B=async()=>{let X=c?.id??null;try{X=await U(c,V=>{X=V}),f(X?await y(X):null),o.onError(null)}catch{o.onError("Could not save the last change.");try{f(X?await g(X):null)}catch{}}};s=s.then(B,B)};return{resume:()=>{const U=async()=>{try{const{sessions:X}=await i.getSessions({limit:1}),V=X[0];V&&!V.isComplete&&f(await h(V.id))}catch{}},B=s.then(U,U);return s=B,B},startGame:U=>m(async(B,X)=>{const V=B?await g(B.id):null;if(V&&!V.isComplete&&(V.arrowCount>0?await i.updateSession(V.id,{isComplete:!0,endTime:Date.now()}):await i.deleteSession(V.id)),U.mode==="practice")return null;const{id:q}=await i.createSession({game:U});return X(q),q}),throwDart:(U,B,X=null)=>{const V=Date.now();m(async(q,Q)=>{if(q?.isComplete)return q.id;let ee=q?.id;ee||(ee=(await i.createSession({game:{mode:"practice"}})).id,Q(ee));const te=ha(q),me=te.next??await i.createEnd(ee,{}),{segment:de,multiplier:je}=ju(U,B),oe=te.x01?te.x01.aim:te.cricket?X&&X.key===te.cricket.aimKey?X.bed:te.cricket.aim:X?.bed??null;return await i.addArrow(me.id,n0(U,B,{segment:de,multiplier:je,aim:oe},V)),ee})},undo:()=>m(async U=>{if(!U)return null;const B=co(U);return!B||!await b(U)||await i.removeArrow(B.arrow.id),U.id}),editLastDart:U=>m(async B=>{const X=co(B);if(!B||!X||!await b(B))return B?.id??null;const V=bw(X.arrow.x,X.arrow.y,U);return await i.removeArrow(X.arrow.id),await i.addArrow(X.end.id,n0(V.x,V.y,{segment:U.segment,multiplier:U.multiplier,aim:X.arrow.dart?.aim??null,edited:!0},X.arrow.timestamp)),B.id}),finishSession:()=>m(async U=>U?(await i.updateSession(U.id,{isComplete:!0,endTime:Date.now()}),U.id):null),newSession:()=>m(async()=>null),settled:async()=>{let U=null;for(;U!==s;)U=s,await s}}}function P6(){const[i,o]=w.useState(null),[s,c]=w.useState(!0),[f,h]=w.useState(null),g=w.useMemo(()=>J6(ho(),{onSession:o,onError:h}),[]);return w.useEffect(()=>{let y=!1;return g.resume().finally(()=>{y||c(!1)}),()=>{y=!0}},[g]),{session:i,isLoading:s,error:f,startGame:g.startGame,throwDart:g.throwDart,undo:g.undo,editLastDart:g.editLastDart,finishSession:g.finishSession,newSession:g.newSession}}function Sm(i,o){const s=o?i:null,[c,f]=w.useState(null);return w.useEffect(()=>{if(!s)return;let h=!1;return h6(ho(),s).then(g=>{h||f({key:s,best:g})},g=>{}),()=>{h=!0}},[s]),s&&c?.key===s?c.best:void 0}function W6(i){const o=w.useCallback(s=>{const c=window.matchMedia(i);return c.addEventListener("change",s),()=>c.removeEventListener("change",s)},[i]);return w.useSyncExternalStore(o,()=>window.matchMedia(i).matches,()=>!1)}function F6(i){const[o,s]=w.useState(new Map),c=w.useRef([]),f=w.useCallback(async()=>{if(!i){s(new Map);return}const h=await gb(i);c.current.forEach(y=>URL.revokeObjectURL(y)),c.current=[];const g=new Map;for(const y of h.sort((b,m)=>b.createdAt-m.createdAt)){const b=URL.createObjectURL(y.blob);c.current.push(b),g.set(y.endId,[...g.get(y.endId)??[],b])}s(g)},[i]);return w.useEffect(()=>{f()},[f]),w.useEffect(()=>()=>{c.current.forEach(h=>URL.revokeObjectURL(h))},[]),{pictures:o,refresh:f}}function I6({number:i,player:o,darts:s,result:c,notes:f=[]}){return[`${[`Visit ${i}`,...o?[o]:[],...s].join(" · ")} = ${c}`,...f].join(" · ")}function e4(i,o,s){return i.map(c=>{const f=o.get(c.id)??[],h=f.length>0?s(c):"";return{visit:c,photos:f.map(g=>({key:g,url:g,alt:`Visit ${c.endNumber} picture`,caption:h}))}})}const t4=u.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${Ie};

  @media ${Ee} {
    font-size: 24px;
    min-width: 50px;
  }
`,a4=u.div`
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 15px;
  color: #374151;
`,n4=u.div`
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #111827;

  @media ${Ee} {
    font-size: 30px;
  }
`,i0=u.div`
  font-size: 15px;
  font-weight: 600;
  color: ${Ie};
`,zm=u.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${i=>i.$tone==="bust"?"#dc2626":Ie};
`,Em=u.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`,l0="(100vw - 2 * var(--darts-pad-x))",i4=`max(min(240px, ${l0} * 0.5), ${l0} * 0.42, min(100vw - 100dvh - 20px, 520px))`,l4="clamp(200px, 30vw, 280px)",r4=uu`
  @media ${Ee} {
    :root {
      --darts-pad-x: 16px;
      --darts-side: ${i=>i.$cricket?l4:i4};
      --local-note-left: auto;
      --local-note-right: var(--darts-pad-x);
      --local-note-transform: none;
      --local-note-width: var(--darts-side);
      --local-note-max-width: none;
    }
  }

  @media ${Ee} and (max-width: 768px) {
    :root {
      --darts-pad-x: 8px;
    }
  }
`,o4=u.div`
  ${J0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${mi}, 0px));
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

  ${v2}

  @media ${Ee} {
    --pad-bottom: var(--pad-y);
    gap: 6px 8px;
    grid-template-columns: minmax(0, 1fr) var(--darts-side);
  }
`,vi="(min-width: 769px) and (min-height: 501px)",s4=u.div`
  grid-area: header;
  flex: none;
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: inherit;

  @media ${vi} {
    margin-top: auto;
  }

  /* The smallest phones: room for the game's name beside three buttons */
  @media (max-width: 360px) {
    h1 {
      font-size: 18px;
    }
  }

  /* Side column: compact cards, so they and the buttons fit beside the
     board (and above the note) on the shortest phones */
  @media ${Ee} {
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
`,c4=u(Vt)`
  @media ${Ee}, (max-height: 600px) {
    display: none;
  }
`,jm=u.div`
  min-width: 0;

  .nowrap {
    white-space: nowrap;
  }
`,km=u(Vt)``,Tm="game-header",u4=u(ma)`
  @media ${Ee} {
    container: ${Tm} / inline-size;
  }
`,Am=u.div`
  display: flex;
  flex: none;
  gap: 6px;

  @media (max-width: 360px), ${Ee} {
    gap: 4px;
  }
`,d4=u(gn)`
  /* One line, so the buttons never drop to a line of their own (40px more
     on the shortest phones). The visit line wraps instead, and a game name
     too long for the room left shrinks to an ellipsis. */
  flex-wrap: nowrap;

  @media (max-width: 360px), ${Ee} {
    gap: 6px;
  }

  /* A narrow side column (cricket's, 200px on the smallest phones, or
     practice's on small phones) has no room for the game's name beside the
     three buttons: the name has the first line to itself and the buttons sit
     beside the visit line under it (as tall as the name and visit line were
     beside Stats and Menu alone). Wider columns keep the one line. */
  @container ${Tm} (max-width: 279px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: 'name name' 'visit buttons';
    gap: 0 6px;

    ${jm} {
      display: contents;
    }

    h1 {
      grid-area: name;
    }

    ${km} {
      grid-area: visit;
    }

    ${Am} {
      grid-area: buttons;
    }
  }
`,f4=u.div`
  ${w2}
  width: 100%;

  @media ${vi} {
    max-height: calc(100vw - 32px);
  }

  /* One screen tall, less the screen's padding (the note is under the side
     column, not the board) */
  @media ${Ee} {
    height: calc(100dvh - 2 * var(--pad-y));
  }
`,p4=u.div`
  grid-area: controls;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  @media ${vi} {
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
  @media ${Ee} {
    margin-bottom: max(0px, var(${mi}, 0px) - var(--pad-y));

    button {
      padding: 9px 10px;
      font-size: 14px;
    }
  }
`,h4=u.div`
  color: #b91c1c;
  font-size: 13px;
`,m4=u.ol`
  --photo-h: 140px;
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  @media ${Ee} {
    --photo-h: 120px;
  }

  @media (max-width: 480px) {
    --photo-h: 150px;
  }
`,x4=u.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`,g4=u(au)`
  margin-left: 6px;

  @media (max-width: 480px) {
    flex-basis: 100%;
    margin-left: 0;
  }
`,Rm=`(max-width: 480px), ${Ee}`,r0=u.span`
  @media ${Rm} {
    display: none;
  }
`,o0=u(da)`
  @media ${Rm} {
    padding: 10px 12px;
  }

  /* The smallest phones: room for the game's name beside three buttons */
  @media (max-width: 360px) {
    padding: 10px 8px;
  }

  @media ${Ee} {
    padding: 6px 8px;
  }
`,b4=u(Yy)`
  && {
    flex: none;
    width: 40px;
    height: 40px;
    padding: 0;
  }

  @media ${Ee} {
    && {
      width: 32px;
      height: 32px;
    }
  }
`,y4=u.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: calc(100% + 8px);
  margin: 0 0 2px -8px;
  padding: 2px 8px;
  border: 1px solid #bbf7d0;
  border-radius: 8px;
  background: #f0fdf4;
  cursor: pointer;
  font: inherit;
  color: inherit;

  &:hover {
    border-color: ${Ie};
  }

  .chevron {
    font-size: 14px;
    color: ${Ie};
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 360px), ${Ee} {
    max-width: calc(100% + 6px);
    gap: 4px;
    margin-left: -6px;
    padding: 2px 6px;
  }
`,s0=u.div`
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;

  @media ${Ee} {
    font-size: 17px;
  }
`,v4=u.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,w4=u.button`
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
  white-space: nowrap;
`,S4=u.div`
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
  color: #374151;
  opacity: 0.65;

  @media ${Ee} {
    font-size: 14px;
  }
`,z4=u(ma)`
  @media ${Ee} {
    [data-testid='aim-button'] {
      padding: 4px 8px;
      font-size: 13px;
    }
  }
`,E4="calc(52px + var(--score-cols) * 64px)",j4="calc(60px + var(--score-cols) * 48px)",k4="calc(68px + var(--score-cols) * 84px)",T4="calc(84px + var(--score-cols) * 104px)",A4="(orientation: landscape) and (min-height: 700px)",R4="(orientation: landscape) and (min-height: 950px)",M4=`${vi} and (orientation: portrait)`,Du="(orientation: portrait) and (max-width: 768px)",D4=u.div`
  grid-area: target;
  --score-width: ${E4};
  width: 100%;
  min-width: 0;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;

  @media ${Du} {
    --cs-row: 24px;
  }

  /* Desktop windows taller than wide: grouped with the cards and buttons */
  @media ${vi} and (orientation: portrait) {
    flex: 0 1 auto;
  }

  @media (orientation: landscape) {
    flex: 1 1 0;
    min-height: 240px;
    flex-direction: row;
    gap: 12px;
    container-type: size;
  }

  @media ${A4}, ${M4} {
    --score-width: ${k4};
    --cs-row: 30px;
    --cs-head: 34px;
    --cs-font: 17px;
    --cs-mark: 24px;
    gap: 20px;
  }

  @media ${R4} {
    --score-width: ${T4};
    --cs-row: 40px;
    --cs-head: 44px;
    --cs-font: 21px;
    --cs-mark: 30px;
    gap: 28px;
  }

  /* Side column layout: one screen tall (less the screen's padding; the
     local data note is under the side column), in view if the column
     scrolls; narrow player columns */
  @media ${Ee} {
    --score-width: ${j4};
    --cs-font: 13px;
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 2 * var(--pad-y));
    min-height: 0;
  }
`,C4=u.div`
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
  @media ${vi} and (orientation: portrait) {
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
`,O4=u(ma)`
  flex: none;
  width: 100%;
  max-width: 480px;
  padding: 6px 8px;

  @media ${Du} {
    max-width: 560px;
  }

  @media (orientation: landscape) {
    width: var(--score-width);
    max-width: none;
  }
`,N4=cu`
  0% { opacity: 0; }
  12% { opacity: 1; }
  70% { opacity: 1; }
  100% { opacity: 0; }
`,$4=u.div`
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
  animation: ${N4} 1.8s ease forwards;
`;function bn(i){return fa(Al(i))}const U4={segment:20,multiplier:3};function _4(i){const o=Tu([i]).threeDartAverage;return o===null?"–":o.toFixed(2)}const B4=({onMenu:i,onStats:o,onProfile:s,profileRef:c})=>d.jsxs(Am,{children:[d.jsxs(o0,{onClick:o,"aria-label":"Stats",title:"Stats","data-testid":"darts-stats-button",children:["📊",d.jsx(r0,{children:" Stats"})]}),d.jsxs(o0,{onClick:i,"aria-label":"Menu",title:"Menu","data-testid":"darts-menu-button",children:["☰",d.jsx(r0,{children:" Menu"})]}),d.jsx(b4,{ref:c,onClick:s,"data-testid":"profile-button"})]}),Cu=i=>i===0;function c0(i,o){return Cu(o)?"Your turn":`${i}'s turn`}function L4(i,o){return Cu(o)?"You win!":`${i} wins!`}function H4(i,o){return Cu(o)?"your":`${i}'s`}function Mm(i){const o=i?.scored?` +${i.scored}`:"";return`${rt(i?.marks??0,"mark")}${o}`}function Dm(i,o,s){if(s)return Mm(o);const c=i?.arrows??[];return String(o?.scored??c.reduce((f,h)=>f+h.score,0))}const ru=({visit:i,outcome:o,cricket:s=!1})=>{const c=o?.bust,f=i?.arrows??[];return d.jsxs(a4,{"data-testid":"visit-strip",children:[Array.from({length:yn},(h,g)=>{const y=f[g];return d.jsx(g6,{$empty:!y,"data-testid":"visit-slot",children:y?bn(y):"·"},g)}),d.jsx("strong",{"data-testid":"visit-total",children:Dm(i,o,s)}),c&&d.jsx(zm,{$tone:"bust","data-testid":"visit-bust",children:"BUST"})]})},Y4=({session:i,darts:o})=>{const c=ha(i).cricket,f=c.players.length===1,h=Sm(i.id,f),g=c.state.winner,y=f&&g!==null?Vw(o,h):null;return d.jsxs(d.Fragment,{children:[d.jsx(Mu,{"data-testid":"cricket-winner",children:g===null?"Game ended":f?`Closed out in ${rt(o,"dart")}`:L4(c.players[g],g)}),y&&d.jsx(Vt,{"data-testid":"cricket-best",children:y})]})},q4=({session:i,pictures:o,onUndo:s,onNew:c,menu:f})=>{const h=ha(i),g=h.cricket,y=[...i.ends].filter(O=>O.arrows.length>0).sort((O,D)=>O.endNumber-D.endNumber),b=y.reduce((O,D)=>O+D.arrows.length,0),m=y.find(O=>h.outcomes.get(O.id)?.checkout),v=!!g&&g.players.length>1,S=e4(y,o,O=>{const D=h.outcomes.get(O.id);return I6({number:O.endNumber,player:v?g.players[D?.player??0]:void 0,darts:O.arrows.map(bn),result:Dm(O,D,!!g),notes:[...D?.bust?["bust"]:[],...D?.checkout?["checkout"]:[]]})}),E=I0(S),[k,T]=w.useState(null);return d.jsxs(x6,{children:[d.jsx(ma,{"data-testid":"darts-summary",children:d.jsxs(gn,{children:[d.jsxs("div",{children:[g?d.jsx(Y4,{session:i,darts:b}):d.jsx(Mu,{children:h.finished?d.jsx("span",{"data-testid":"leg-won",children:"Leg won!"}):"Session complete"}),d.jsxs(Vt,{"data-testid":"summary-game",children:[uo(h.config)," · ",rt(y.length,"visit")," ·"," ",rt(b,"dart"),m&&` · checkout ${h.outcomes.get(m.id).scored}`]}),!g&&d.jsxs(Vt,{"data-testid":"summary-average",children:["3-dart average ",_4(i)]})]}),f]})}),g&&d.jsx(ma,{style:{maxWidth:520},children:d.jsx(vm,{state:g.state,players:g.players,current:g.state.winner,totals:!0,testId:"cricket-final"})}),d.jsx(ma,{children:d.jsx(m4,{children:S.map(({visit:O,photos:D})=>{const _=h.outcomes.get(O.id),U=_?.player??0;return d.jsxs(x4,{"data-testid":"summary-visit",children:[d.jsxs(Vt,{children:["Visit ",O.endNumber]}),v&&d.jsx("strong",{style:{color:xt(U)},children:g.players[U]}),d.jsx(ru,{visit:O,outcome:_,cricket:!!g}),_?.checkout&&d.jsx(zm,{$tone:"win",children:"Checkout"}),d.jsx(g4,{photos:D,onOpen:B=>T(em(E,B.key)),testId:"visit-picture"})]},O.id)})})}),k!==null&&E.length>0&&d.jsx(nm,{photos:E,index:Math.min(k,E.length-1),onIndexChange:T,onClose:()=>T(null)}),d.jsxs(Em,{children:[h.finished&&d.jsx(da,{onClick:s,"data-testid":"summary-undo",children:"Undo last dart"}),d.jsx(da,{$variant:"primary",onClick:c,"data-testid":"darts-new-game",children:"New game"})]})]})},G4=()=>d.jsxs(d.Fragment,{children:[d.jsx(m6,{}),d.jsx(X4,{})]}),X4=()=>{const{session:i,isLoading:o,error:s,startGame:c,throwDart:f,undo:h,editLastDart:g,finishSession:y,newSession:b}=P6(),[m,v]=w.useState(!1),[S,E]=w.useState(!1),[k,T]=w.useState(!1),[O,D]=w.useState(!1),[_,U]=w.useState(!1),B=w.useRef(null),[X,V]=w.useState(!1),[q,Q]=w.useState(U4),[ee,te]=w.useState(null),[me,de]=w.useState(!1),je=w.useRef(null),oe=w.useMemo(()=>ha(i),[i]),ke=co(i),P=ke?.end,N=oe.cricket,G=N?.players.length===1,K=N?N.turn+1:oe.next?oe.next.endNumber:(P?.endNumber??0)+1,se=i?.id??null,fe=ke?.arrow.dart?.aim;w.useEffect(()=>{fe&&i?.game?.mode!=="cricket"&&Q(fe)},[se]);const qe=Sm(se,G&&!i?.isComplete),Te=W6(Du),{pictures:pe,refresh:$e}=F6(se),{uploadEndPicture:gt}=M2(se??"",P?.id??""),bt=!!N&&!G&&!!ke&&oe.dartsLeft===yn,zn=w.useMemo(()=>(P?.arrows??[]).map(Ge=>({id:Ge.id,x:Ge.x,y:Ge.y,label:bn(Ge)})),[P]),Za=d.jsx(B4,{onMenu:()=>T(!0),onStats:()=>D(!0),onProfile:()=>U(!0),profileRef:B}),ba=i&&!i.isComplete?i.arrowCount:0,En=d.jsxs(d.Fragment,{children:[k&&d.jsx(d6,{onClose:()=>T(!1)}),O&&d.jsx(C6,{onClose:()=>D(!1)}),d.jsx(i2,{isOpen:_,onClose:()=>U(!1),triggerElementRef:B}),X&&d.jsx(K6,{current:i?.isComplete?{mode:"practice"}:oe.config,dartsInProgress:ba,onClose:()=>V(!1),onStart:Ge=>{V(!1),c(Ge)}})]});if(o)return d.jsx(lm,{title:"Loading Darts...",showSpinner:!0});if(i?.isComplete)return d.jsxs(d.Fragment,{children:[d.jsx(q4,{session:i,pictures:pe,onUndo:h,onNew:b,menu:Za}),En]});const ya=oe.config.mode==="practice",Ka=i?.arrowCount??0,Ja=N?.aimKey??"",Pa=ee&&ee.key===Ja?ee.bed:null,jn=oe.x01?oe.x01.aim:N?Pa??N.aim:q,Nl=P?pe.get(P.id)?.length??0:0,Le=N?.current??0,$l=N?.players[Le]??"",Wa=P?oe.outcomes.get(P.id)?.player??0:0,wi=N?.players[Wa]??"",Kt=N&&!G?H4(wi,Wa):null,yo=async Ge=>{const Bt=Ge.target.files?.[0];if(Ge.target.value="",!(!Bt||!P)){de(!0);try{await gt(Bt),await $e()}finally{de(!1)}}},Si=d.jsx(Sw,{darts:zn,aim:jn,dartsDimmed:bt,onThrow:(Ge,Bt)=>f(Ge,Bt,ya?{bed:q}:Pa?{bed:Pa,key:Ja}:null)}),vo=d.jsxs(da,{onClick:()=>E(!0),"data-testid":"aim-button",children:["Aiming at ",d.jsx("span",{"data-testid":"aim-label",children:fa(jn)})," ▾"]});return d.jsxs(o4,{children:[d.jsx(r4,{$cricket:!!N}),d.jsxs(s4,{"data-testid":"game-header",children:[d.jsx(u4,{children:d.jsxs(d4,{children:[d.jsxs(jm,{children:[d.jsx(Mu,{children:d.jsxs(y4,{onClick:()=>V(!0),title:"Change game","aria-label":`Change game (${uo(oe.config)})`,"data-testid":"darts-game-button",children:[d.jsx("span",{className:"name","data-testid":"game-name",children:uo(oe.config)}),d.jsx("span",{className:"chevron","aria-hidden":!0,children:"▾"})]})}),d.jsxs(km,{"data-testid":"visit-line",children:[d.jsxs("span",{className:"nowrap",children:["Visit ",d.jsx("span",{"data-testid":"visit-number",children:K})]}),N&&!G&&d.jsxs(d.Fragment,{children:[" · ",d.jsxs("span",{className:"nowrap",children:["Round"," ",Math.floor(N.turn/N.players.length)+1]})]})]})]}),Za]})}),oe.x01?d.jsx(ma,{"data-testid":"scoreboard",children:d.jsxs(gn,{children:[d.jsxs("div",{children:[d.jsx(Vt,{children:"Remaining"}),d.jsx(n4,{"data-testid":"remaining",children:oe.x01.remaining})]}),d.jsxs("div",{style:{textAlign:"right"},children:[oe.x01.state.opened?oe.x01.checkout?d.jsxs(i0,{"data-testid":"checkout-hint",children:["Checkout: ",oe.x01.checkout.map(fa).join(" ")]}):null:d.jsx(i0,{"data-testid":"double-in-note",children:"Double in: hit a double to start"}),d.jsxs(Vt,{children:["Aiming at"," ",d.jsx("span",{"data-testid":"x01-aim",children:fa(oe.x01.aim)})]})]})]})}):N?d.jsxs(z4,{"data-testid":"cricket-turn-card",style:{borderColor:xt(Le)},children:[d.jsxs(gn,{children:[G?d.jsxs(s0,{style:{color:Ie},children:[d.jsx("span",{"data-testid":"cricket-solo-darts",children:rt(Ka,"dart")}),typeof qe=="number"&&d.jsxs(Vt,{as:"span","data-testid":"cricket-solo-best",children:[" ","Best ",qe]})]}):d.jsx(s0,{"data-testid":"cricket-turn",style:{color:xt(Le)},children:c0($l,Le)}),d.jsxs(w4,{onClick:()=>E(!0),title:"Where you are aiming","data-testid":"aim-button",children:["Aim ",d.jsx("span",{"data-testid":"aim-label",children:fa(jn)})," ▾"]})]}),d.jsxs(gn,{style:{marginTop:6},children:[d.jsx(v4,{"data-testid":"last-dart",children:ke?bn(ke.arrow):"–"}),bt&&P?d.jsxs(S4,{"data-testid":"previous-visit","data-player":Wa,children:[d.jsxs("strong",{"data-testid":"previous-visit-player",style:{color:xt(Wa)},children:[wi,":"]})," ",d.jsx("span",{"data-testid":"previous-visit-darts",children:P.arrows.map(bn).join(" · ")})," · ",Mm(oe.outcomes.get(P.id))]}):d.jsx(ru,{visit:P,outcome:P?oe.outcomes.get(P.id):void 0,cricket:!0})]})]}):d.jsx(ma,{children:d.jsxs(gn,{children:[d.jsx(c4,{children:"Free practice: tap where each dart landed"}),vo]})}),!N&&d.jsx(ma,{children:d.jsxs(gn,{children:[d.jsx(t4,{"data-testid":"last-dart",children:ke?bn(ke.arrow):"–"}),d.jsx(ru,{visit:P,outcome:P?oe.outcomes.get(P.id):void 0})]})})]}),N?d.jsxs(D4,{style:{"--score-cols":N.players.length},children:[d.jsx(O4,{"data-testid":"cricket-scoreboard-card",children:d.jsx(vm,{state:N.state,players:N.players,current:Le,rows:Te})}),d.jsxs(C4,{"data-testid":"dartboard-area",children:[Si,bt&&d.jsx($4,{style:{background:xt(Le)},"data-testid":"turn-flash",children:c0($l,Le)},`${Le}:${K}`)]})]}):d.jsx(f4,{"data-testid":"dartboard-area",children:Si}),d.jsx("span",{hidden:!0,"data-testid":"darts-thrown","data-count":Ka,"data-session":se??""}),d.jsxs(p4,{"data-testid":"action-bar",children:[s&&d.jsx(h4,{role:"alert",children:s}),d.jsxs(Em,{children:[d.jsx(da,{onClick:h,disabled:!ke,"data-testid":"darts-undo",children:"Undo"}),d.jsxs(da,{onClick:()=>v(!0),disabled:!ke,title:`Correct ${Kt??"the"} last dart`,"aria-label":"Edit last dart","data-testid":"darts-edit-last",children:[d.jsx("span",{className:"long",children:"Edit last dart"}),d.jsx("span",{className:"short",children:"Edit dart"})]}),d.jsxs(da,{onClick:()=>je.current?.click(),disabled:!P||me,title:`Take a picture of ${Kt??"this"} visit`,"aria-label":`Take a picture of ${Kt??"this"} visit`,"data-testid":"visit-photo-button",children:["📷",Nl>0&&d.jsxs("span",{"data-testid":"visit-photo-count",children:[" ",Nl]})]}),d.jsx(da,{$variant:"danger",onClick:y,disabled:Ka===0,"aria-label":ya?"Finish session":"End game","data-testid":"darts-finish-session",children:ya?d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"long",children:"Finish session"}),d.jsx("span",{className:"short",children:"Finish"})]}):"End game"})]})]}),d.jsx("input",{ref:je,type:"file",accept:"image/jpeg,image/png,image/webp",capture:"environment",style:{display:"none"},onChange:yo,"data-testid":"visit-photo-input"}),En,m&&ke&&d.jsx(t0,{title:`Correct ${Kt??"the"} last dart (${bn(ke.arrow)})`,initial:Al(ke.arrow),allowMiss:!0,testId:"edit-dart-picker",onClose:()=>v(!1),onPick:Ge=>{v(!1),g(Ge)}}),S&&d.jsx(t0,{title:"Aiming at",initial:jn,testId:"aim-picker",onClose:()=>E(!1),onPick:Ge=>{E(!1),N?te({key:Ja,bed:Ge}):Q(Ge)}})]})},u0=uu`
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
`,Q4=u.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function V4(){const{isInitialized:i,isLoading:o}=yu(),[s,c]=w.useState({message:"",isVisible:!1});w.useEffect(()=>{const h=g=>{c({message:g.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",h),()=>window.removeEventListener("profileSaveSuccess",h)},[]);const f=()=>{c(h=>({...h,isVisible:!1}))};return!i||o?d.jsxs(d.Fragment,{children:[d.jsx(u0,{}),d.jsx(lm,{title:"Loading Darts...",showSpinner:!0})]}):d.jsxs(Q4,{children:[d.jsx(u0,{}),d.jsx(fw,{}),d.jsx(k2,{}),d.jsxs(m1,{children:[d.jsx(Pc,{path:"/",element:d.jsx(G4,{})}),d.jsx(Pc,{path:"*",element:d.jsx(p1,{to:"/",replace:!0})})]}),d.jsx(dw,{message:s.message,isVisible:s.isVisible,onClose:f,duration:1e3})]})}function Z4(){return d.jsx(mw,{children:d.jsx(V4,{})})}const ou="/darts/";Xa().catch(i=>{});sv();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${ou}sw.js`,{scope:ou}).then(i=>{}).catch(i=>{})});Eb.createRoot(document.getElementById("root")).render(d.jsx(w.StrictMode,{children:d.jsx(B1,{basename:ou.replace(/\/$/,"")||void 0,children:d.jsx(Z4,{})})}));export{F4 as i};
