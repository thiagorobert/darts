var Jg=Object.defineProperty;var Pg=(i,o,s)=>o in i?Jg(i,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):i[o]=s;var At=(i,o,s)=>Pg(i,typeof o!="symbol"?o+"":o,s);import{r as w,d as u,R as ma,l as ru,m as ou,f as su}from"./styled-components-BpJn-4eN.js";import{r as Wg,a as x0}from"./react-vendor-9sitkZcQ.js";import{T as ao,D as Vc,a as m0,V as co,p as Qt,b as Wr,g as Qa,S as uo,B as Fg,c as Ig,l as Rl,r as eb,d as tb,e as ab,t as kh,I as cu,f as Tc,h as nb,i as yl,j as Th,k as ib,m as lb,n as rb,A as ob,s as sb,o as cb,q as ub,L as db,u as fb}from"./utils-DJPH5d0z.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const m of h.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&c(m)}).observe(document,{childList:!0,subtree:!0});function s(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(f){if(f.ep)return;f.ep=!0;const h=s(f);fetch(f.href,h)}})();var Ac={exports:{}},vl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ah;function pb(){if(Ah)return vl;Ah=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function s(c,f,h){var m=null;if(h!==void 0&&(m=""+h),f.key!==void 0&&(m=""+f.key),"key"in f){h={};for(var v in f)v!=="key"&&(h[v]=f[v])}else h=f;return f=h.ref,{$$typeof:i,type:c,key:m,ref:f!==void 0?f:null,props:h}}return vl.Fragment=o,vl.jsx=s,vl.jsxs=s,vl}var Rh;function hb(){return Rh||(Rh=1,Ac.exports=pb()),Ac.exports}var d=hb(),Rc={exports:{}},wl={},Mc={exports:{}},Dc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mh;function xb(){return Mh||(Mh=1,(function(i){function o($,G){var K=$.length;$.push(G);e:for(;0<K;){var re=K-1>>>1,he=$[re];if(0<f(he,G))$[re]=G,$[K]=he,K=re;else break e}}function s($){return $.length===0?null:$[0]}function c($){if($.length===0)return null;var G=$[0],K=$.pop();if(K!==G){$[0]=K;e:for(var re=0,he=$.length,Oe=he>>>1;re<Oe;){var ze=2*(re+1)-1,fe=$[ze],Ne=ze+1,rt=$[Ne];if(0>f(fe,K))Ne<he&&0>f(rt,fe)?($[re]=rt,$[Ne]=K,re=Ne):($[re]=fe,$[ze]=K,re=ze);else if(Ne<he&&0>f(rt,K))$[re]=rt,$[Ne]=K,re=Ne;else break e}}return G}function f($,G){var K=$.sortIndex-G.sortIndex;return K!==0?K:$.id-G.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;i.unstable_now=function(){return h.now()}}else{var m=Date,v=m.now();i.unstable_now=function(){return m.now()-v}}var y=[],x=[],b=1,E=null,z=3,T=!1,A=!1,U=!1,D=!1,_=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function X($){for(var G=s(x);G!==null;){if(G.callback===null)c(x);else if(G.startTime<=$)c(x),G.sortIndex=G.expirationTime,o(y,G);else break;G=s(x)}}function Q($){if(U=!1,X($),!A)if(s(y)!==null)A=!0,q||(q=!0,te());else{var G=s(x);G!==null&&Ye(Q,G.startTime-$)}}var q=!1,V=-1,ae=5,ee=-1;function F(){return D?!0:!(i.unstable_now()-ee<ae)}function le(){if(D=!1,q){var $=i.unstable_now();ee=$;var G=!0;try{e:{A=!1,U&&(U=!1,O(V),V=-1),T=!0;var K=z;try{t:{for(X($),E=s(y);E!==null&&!(E.expirationTime>$&&F());){var re=E.callback;if(typeof re=="function"){E.callback=null,z=E.priorityLevel;var he=re(E.expirationTime<=$);if($=i.unstable_now(),typeof he=="function"){E.callback=he,X($),G=!0;break t}E===s(y)&&c(y),X($)}else c(y);E=s(y)}if(E!==null)G=!0;else{var Oe=s(x);Oe!==null&&Ye(Q,Oe.startTime-$),G=!1}}break e}finally{E=null,z=K,T=!1}G=void 0}}finally{G?te():q=!1}}}var te;if(typeof B=="function")te=function(){B(le)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,He=ue.port2;ue.port1.onmessage=le,te=function(){He.postMessage(null)}}else te=function(){_(le,0)};function Ye($,G){V=_(function(){$(i.unstable_now())},G)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function($){$.callback=null},i.unstable_forceFrameRate=function($){0>$||125<$||(ae=0<$?Math.floor(1e3/$):5)},i.unstable_getCurrentPriorityLevel=function(){return z},i.unstable_next=function($){switch(z){case 1:case 2:case 3:var G=3;break;default:G=z}var K=z;z=G;try{return $()}finally{z=K}},i.unstable_requestPaint=function(){D=!0},i.unstable_runWithPriority=function($,G){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var K=z;z=$;try{return G()}finally{z=K}},i.unstable_scheduleCallback=function($,G,K){var re=i.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?re+K:re):K=re,$){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=K+he,$={id:b++,callback:G,priorityLevel:$,startTime:K,expirationTime:he,sortIndex:-1},K>re?($.sortIndex=K,o(x,$),s(y)===null&&$===s(x)&&(U?(O(V),V=-1):U=!0,Ye(Q,K-re))):($.sortIndex=he,o(y,$),A||T||(A=!0,q||(q=!0,te()))),$},i.unstable_shouldYield=F,i.unstable_wrapCallback=function($){var G=z;return function(){var K=z;z=G;try{return $.apply(this,arguments)}finally{z=K}}}})(Dc)),Dc}var Dh;function mb(){return Dh||(Dh=1,Mc.exports=xb()),Mc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ch;function gb(){if(Ch)return wl;Ch=1;var i=mb(),o=Wg(),s=x0();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function m(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(h(e)!==e)throw Error(c(188))}function y(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var r=l.alternate;if(r===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===a)return v(l),e;if(r===n)return v(l),t;r=r.sibling}throw Error(c(188))}if(a.return!==n.return)a=l,n=r;else{for(var p=!1,g=l.child;g;){if(g===a){p=!0,a=l,n=r;break}if(g===n){p=!0,n=l,a=r;break}g=g.sibling}if(!p){for(g=r.child;g;){if(g===a){p=!0,a=r,n=l;break}if(g===n){p=!0,n=r,a=l;break}g=g.sibling}if(!p)throw Error(c(189))}}if(a.alternate!==n)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function x(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=x(e),t!==null)return t;e=e.sibling}return null}var b=Object.assign,E=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),_=Symbol.for("react.provider"),O=Symbol.for("react.consumer"),B=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),V=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),ee=Symbol.for("react.activity"),F=Symbol.for("react.memo_cache_sentinel"),le=Symbol.iterator;function te(e){return e===null||typeof e!="object"?null:(e=le&&e[le]||e["@@iterator"],typeof e=="function"?e:null)}var ue=Symbol.for("react.client.reference");function He(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ue?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case A:return"Fragment";case D:return"Profiler";case U:return"StrictMode";case Q:return"Suspense";case q:return"SuspenseList";case ee:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case T:return"Portal";case B:return(e.displayName||"Context")+".Provider";case O:return(e._context.displayName||"Context")+".Consumer";case X:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case V:return t=e.displayName||null,t!==null?t:He(e.type)||"Memo";case ae:t=e._payload,e=e._init;try{return He(e(t))}catch{}}return null}var Ye=Array.isArray,$=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},re=[],he=-1;function Oe(e){return{current:e}}function ze(e){0>he||(e.current=re[he],re[he]=null,he--)}function fe(e,t){he++,re[he]=e.current,e.current=t}var Ne=Oe(null),rt=Oe(null),Ut=Oe(null),Ka=Oe(null);function ba(e,t){switch(fe(Ut,t),fe(rt,e),fe(Ne,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?eh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=eh(t),e=th(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ze(Ne),fe(Ne,e)}function _t(){ze(Ne),ze(rt),ze(Ut)}function Ja(e){e.memoizedState!==null&&fe(Ka,e);var t=Ne.current,a=th(t,e.type);t!==a&&(fe(rt,e),fe(Ne,a))}function ya(e){rt.current===e&&(ze(Ne),ze(rt)),Ka.current===e&&(ze(Ka),hl._currentValue=K)}var va=Object.prototype.hasOwnProperty,Sn=i.unstable_scheduleCallback,bt=i.unstable_cancelCallback,Ol=i.unstable_shouldYield,zn=i.unstable_requestPaint,ot=i.unstable_now,En=i.unstable_getCurrentPriorityLevel,Nl=i.unstable_ImmediatePriority,wi=i.unstable_UserBlockingPriority,jn=i.unstable_NormalPriority,qe=i.unstable_LowPriority,Pa=i.unstable_IdlePriority,Dx=i.log,Cx=i.unstable_setDisableYieldValue,Si=null,st=null;function wa(e){if(typeof Dx=="function"&&Cx(e),st&&typeof st.setStrictMode=="function")try{st.setStrictMode(Si,e)}catch{}}var ct=Math.clz32?Math.clz32:$x,Ox=Math.log,Nx=Math.LN2;function $x(e){return e>>>=0,e===0?32:31-(Ox(e)/Nx|0)|0}var $l=256,Ul=4194304;function Wa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _l(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,r=e.suspendedLanes,p=e.pingedLanes;e=e.warmLanes;var g=n&134217727;return g!==0?(n=g&~r,n!==0?l=Wa(n):(p&=g,p!==0?l=Wa(p):a||(a=g&~e,a!==0&&(l=Wa(a))))):(g=n&~r,g!==0?l=Wa(g):p!==0?l=Wa(p):a||(a=n&~e,a!==0&&(l=Wa(a)))),l===0?0:t!==0&&t!==l&&(t&r)===0&&(r=l&-l,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:l}function zi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ux(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uu(){var e=$l;return $l<<=1,($l&4194048)===0&&($l=256),e}function _u(){var e=Ul;return Ul<<=1,(Ul&62914560)===0&&(Ul=4194304),e}function mo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Ei(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _x(e,t,a,n,l,r){var p=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var g=e.entanglements,S=e.expirationTimes,M=e.hiddenUpdates;for(a=p&~a;0<a;){var L=31-ct(a),Y=1<<L;g[L]=0,S[L]=-1;var C=M[L];if(C!==null)for(M[L]=null,L=0;L<C.length;L++){var N=C[L];N!==null&&(N.lane&=-536870913)}a&=~Y}n!==0&&Bu(e,n,0),r!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=r&~(p&~t))}function Bu(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-ct(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&4194090}function Lu(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-ct(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function go(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function bo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Hu(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:vh(e.type))}function Bx(e,t){var a=G.p;try{return G.p=e,t()}finally{G.p=a}}var Sa=Math.random().toString(36).slice(2),Pe="__reactFiber$"+Sa,et="__reactProps$"+Sa,kn="__reactContainer$"+Sa,yo="__reactEvents$"+Sa,Lx="__reactListeners$"+Sa,Hx="__reactHandles$"+Sa,Yu="__reactResources$"+Sa,ji="__reactMarker$"+Sa;function vo(e){delete e[Pe],delete e[et],delete e[yo],delete e[Lx],delete e[Hx]}function Tn(e){var t=e[Pe];if(t)return t;for(var a=e.parentNode;a;){if(t=a[kn]||a[Pe]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=lh(e);e!==null;){if(a=e[Pe])return a;e=lh(e)}return t}e=a,a=e.parentNode}return null}function An(e){if(e=e[Pe]||e[kn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function ki(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function Rn(e){var t=e[Yu];return t||(t=e[Yu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ge(e){e[ji]=!0}var qu=new Set,Gu={};function Fa(e,t){Mn(e,t),Mn(e+"Capture",t)}function Mn(e,t){for(Gu[e]=t,e=0;e<t.length;e++)qu.add(t[e])}var Yx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xu={},Qu={};function qx(e){return va.call(Qu,e)?!0:va.call(Xu,e)?!1:Yx.test(e)?Qu[e]=!0:(Xu[e]=!0,!1)}function Bl(e,t,a){if(qx(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Ll(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Pt(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}var wo,Vu;function Dn(e){if(wo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);wo=t&&t[1]||"",Vu=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+wo+e+Vu}var So=!1;function zo(e,t){if(!e||So)return"";So=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var Y=function(){throw Error()};if(Object.defineProperty(Y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Y,[])}catch(N){var C=N}Reflect.construct(e,[],Y)}else{try{Y.call()}catch(N){C=N}e.call(Y.prototype)}}else{try{throw Error()}catch(N){C=N}(Y=e())&&typeof Y.catch=="function"&&Y.catch(function(){})}}catch(N){if(N&&C&&typeof N.stack=="string")return[N.stack,C.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),p=r[0],g=r[1];if(p&&g){var S=p.split(`
`),M=g.split(`
`);for(l=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;l<M.length&&!M[l].includes("DetermineComponentFrameRoot");)l++;if(n===S.length||l===M.length)for(n=S.length-1,l=M.length-1;1<=n&&0<=l&&S[n]!==M[l];)l--;for(;1<=n&&0<=l;n--,l--)if(S[n]!==M[l]){if(n!==1||l!==1)do if(n--,l--,0>l||S[n]!==M[l]){var L=`
`+S[n].replace(" at new "," at ");return e.displayName&&L.includes("<anonymous>")&&(L=L.replace("<anonymous>",e.displayName)),L}while(1<=n&&0<=l);break}}}finally{So=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Dn(a):""}function Gx(e){switch(e.tag){case 26:case 27:case 5:return Dn(e.type);case 16:return Dn("Lazy");case 13:return Dn("Suspense");case 19:return Dn("SuspenseList");case 0:case 15:return zo(e.type,!1);case 11:return zo(e.type.render,!1);case 1:return zo(e.type,!0);case 31:return Dn("Activity");default:return""}}function Zu(e){try{var t="";do t+=Gx(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function yt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ku(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Xx(e){var t=Ku(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(p){n=""+p,r.call(this,p)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(p){n=""+p},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Hl(e){e._valueTracker||(e._valueTracker=Xx(e))}function Ju(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Ku(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Yl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Qx=/[\n"\\]/g;function vt(e){return e.replace(Qx,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Eo(e,t,a,n,l,r,p,g){e.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?e.type=p:e.removeAttribute("type"),t!=null?p==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+yt(t)):e.value!==""+yt(t)&&(e.value=""+yt(t)):p!=="submit"&&p!=="reset"||e.removeAttribute("value"),t!=null?jo(e,p,yt(t)):a!=null?jo(e,p,yt(a)):n!=null&&e.removeAttribute("value"),l==null&&r!=null&&(e.defaultChecked=!!r),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.name=""+yt(g):e.removeAttribute("name")}function Pu(e,t,a,n,l,r,p,g){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null))return;a=a!=null?""+yt(a):"",t=t!=null?""+yt(t):a,g||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=g?e.checked:!!n,e.defaultChecked=!!n,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(e.name=p)}function jo(e,t,a){t==="number"&&Yl(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Cn(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+yt(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Wu(e,t,a){if(t!=null&&(t=""+yt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+yt(a):""}function Fu(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(c(92));if(Ye(n)){if(1<n.length)throw Error(c(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=yt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n)}function On(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Vx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Iu(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Vx.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function ed(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&Iu(e,l,n)}else for(var r in t)t.hasOwnProperty(r)&&Iu(e,r,t[r])}function ko(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Kx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(e){return Kx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var To=null;function Ao(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Nn=null,$n=null;function td(e){var t=An(e);if(t&&(e=t.stateNode)){var a=e[et]||null;e:switch(e=t.stateNode,t.type){case"input":if(Eo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[et]||null;if(!l)throw Error(c(90));Eo(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Ju(n)}break e;case"textarea":Wu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Cn(e,!!a.multiple,t,!1)}}}var Ro=!1;function ad(e,t,a){if(Ro)return e(t,a);Ro=!0;try{var n=e(t);return n}finally{if(Ro=!1,(Nn!==null||$n!==null)&&(Tr(),Nn&&(t=Nn,e=$n,$n=Nn=null,td(t),e)))for(t=0;t<e.length;t++)td(e[t])}}function Ti(e,t){var a=e.stateNode;if(a===null)return null;var n=a[et]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mo=!1;if(Wt)try{var Ai={};Object.defineProperty(Ai,"passive",{get:function(){Mo=!0}}),window.addEventListener("test",Ai,Ai),window.removeEventListener("test",Ai,Ai)}catch{Mo=!1}var za=null,Do=null,Gl=null;function nd(){if(Gl)return Gl;var e,t=Do,a=t.length,n,l="value"in za?za.value:za.textContent,r=l.length;for(e=0;e<a&&t[e]===l[e];e++);var p=a-e;for(n=1;n<=p&&t[a-n]===l[r-n];n++);return Gl=l.slice(e,1<n?1-n:void 0)}function Xl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ql(){return!0}function id(){return!1}function tt(e){function t(a,n,l,r,p){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=r,this.target=p,this.currentTarget=null;for(var g in e)e.hasOwnProperty(g)&&(a=e[g],this[g]=a?a(r):r[g]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ql:id,this.isPropagationStopped=id,this}return b(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ql)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ql)},persist:function(){},isPersistent:Ql}),t}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=tt(Ia),Ri=b({},Ia,{view:0,detail:0}),Jx=tt(Ri),Co,Oo,Mi,Zl=b({},Ri,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$o,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mi&&(Mi&&e.type==="mousemove"?(Co=e.screenX-Mi.screenX,Oo=e.screenY-Mi.screenY):Oo=Co=0,Mi=e),Co)},movementY:function(e){return"movementY"in e?e.movementY:Oo}}),ld=tt(Zl),Px=b({},Zl,{dataTransfer:0}),Wx=tt(Px),Fx=b({},Ri,{relatedTarget:0}),No=tt(Fx),Ix=b({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),em=tt(Ix),tm=b({},Ia,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),am=tt(tm),nm=b({},Ia,{data:0}),rd=tt(nm),im={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function om(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rm[e])?!!t[e]:!1}function $o(){return om}var sm=b({},Ri,{key:function(e){if(e.key){var t=im[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$o,charCode:function(e){return e.type==="keypress"?Xl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cm=tt(sm),um=b({},Zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),od=tt(um),dm=b({},Ri,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$o}),fm=tt(dm),pm=b({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),hm=tt(pm),xm=b({},Zl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mm=tt(xm),gm=b({},Ia,{newState:0,oldState:0}),bm=tt(gm),ym=[9,13,27,32],Uo=Wt&&"CompositionEvent"in window,Di=null;Wt&&"documentMode"in document&&(Di=document.documentMode);var vm=Wt&&"TextEvent"in window&&!Di,sd=Wt&&(!Uo||Di&&8<Di&&11>=Di),cd=" ",ud=!1;function dd(e,t){switch(e){case"keyup":return ym.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Un=!1;function wm(e,t){switch(e){case"compositionend":return fd(t);case"keypress":return t.which!==32?null:(ud=!0,cd);case"textInput":return e=t.data,e===cd&&ud?null:e;default:return null}}function Sm(e,t){if(Un)return e==="compositionend"||!Uo&&dd(e,t)?(e=nd(),Gl=Do=za=null,Un=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return sd&&t.locale!=="ko"?null:t.data;default:return null}}var zm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zm[e.type]:t==="textarea"}function hd(e,t,a,n){Nn?$n?$n.push(n):$n=[n]:Nn=n,t=Or(t,"onChange"),0<t.length&&(a=new Vl("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Ci=null,Oi=null;function Em(e){Jp(e,0)}function Kl(e){var t=ki(e);if(Ju(t))return e}function xd(e,t){if(e==="change")return t}var md=!1;if(Wt){var _o;if(Wt){var Bo="oninput"in document;if(!Bo){var gd=document.createElement("div");gd.setAttribute("oninput","return;"),Bo=typeof gd.oninput=="function"}_o=Bo}else _o=!1;md=_o&&(!document.documentMode||9<document.documentMode)}function bd(){Ci&&(Ci.detachEvent("onpropertychange",yd),Oi=Ci=null)}function yd(e){if(e.propertyName==="value"&&Kl(Oi)){var t=[];hd(t,Oi,e,Ao(e)),ad(Em,t)}}function jm(e,t,a){e==="focusin"?(bd(),Ci=t,Oi=a,Ci.attachEvent("onpropertychange",yd)):e==="focusout"&&bd()}function km(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Kl(Oi)}function Tm(e,t){if(e==="click")return Kl(t)}function Am(e,t){if(e==="input"||e==="change")return Kl(t)}function Rm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ut=typeof Object.is=="function"?Object.is:Rm;function Ni(e,t){if(ut(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!va.call(t,l)||!ut(e[l],t[l]))return!1}return!0}function vd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function wd(e,t){var a=vd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=vd(a)}}function Sd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Sd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function zd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Yl(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Yl(e.document)}return t}function Lo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Mm=Wt&&"documentMode"in document&&11>=document.documentMode,_n=null,Ho=null,$i=null,Yo=!1;function Ed(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Yo||_n==null||_n!==Yl(n)||(n=_n,"selectionStart"in n&&Lo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),$i&&Ni($i,n)||($i=n,n=Or(Ho,"onSelect"),0<n.length&&(t=new Vl("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=_n)))}function en(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Bn={animationend:en("Animation","AnimationEnd"),animationiteration:en("Animation","AnimationIteration"),animationstart:en("Animation","AnimationStart"),transitionrun:en("Transition","TransitionRun"),transitionstart:en("Transition","TransitionStart"),transitioncancel:en("Transition","TransitionCancel"),transitionend:en("Transition","TransitionEnd")},qo={},jd={};Wt&&(jd=document.createElement("div").style,"AnimationEvent"in window||(delete Bn.animationend.animation,delete Bn.animationiteration.animation,delete Bn.animationstart.animation),"TransitionEvent"in window||delete Bn.transitionend.transition);function tn(e){if(qo[e])return qo[e];if(!Bn[e])return e;var t=Bn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in jd)return qo[e]=t[a];return e}var kd=tn("animationend"),Td=tn("animationiteration"),Ad=tn("animationstart"),Dm=tn("transitionrun"),Cm=tn("transitionstart"),Om=tn("transitioncancel"),Rd=tn("transitionend"),Md=new Map,Go="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Go.push("scrollEnd");function Dt(e,t){Md.set(e,t),Fa(t,[e])}var Dd=new WeakMap;function wt(e,t){if(typeof e=="object"&&e!==null){var a=Dd.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Zu(t)},Dd.set(e,t),t)}return{value:e,source:t,stack:Zu(t)}}var St=[],Ln=0,Xo=0;function Jl(){for(var e=Ln,t=Xo=Ln=0;t<e;){var a=St[t];St[t++]=null;var n=St[t];St[t++]=null;var l=St[t];St[t++]=null;var r=St[t];if(St[t++]=null,n!==null&&l!==null){var p=n.pending;p===null?l.next=l:(l.next=p.next,p.next=l),n.pending=l}r!==0&&Cd(a,l,r)}}function Pl(e,t,a,n){St[Ln++]=e,St[Ln++]=t,St[Ln++]=a,St[Ln++]=n,Xo|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Qo(e,t,a,n){return Pl(e,t,a,n),Wl(e)}function Hn(e,t){return Pl(e,null,null,t),Wl(e)}function Cd(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(l=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,l&&t!==null&&(l=31-ct(a),e=r.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),r):null}function Wl(e){if(50<rl)throw rl=0,Ws=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Yn={};function Nm(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dt(e,t,a,n){return new Nm(e,t,a,n)}function Vo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ft(e,t){var a=e.alternate;return a===null?(a=dt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Od(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Fl(e,t,a,n,l,r){var p=0;if(n=e,typeof e=="function")Vo(e)&&(p=1);else if(typeof e=="string")p=Ug(e,a,Ne.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ee:return e=dt(31,a,t,l),e.elementType=ee,e.lanes=r,e;case A:return an(a.children,l,r,t);case U:p=8,l|=24;break;case D:return e=dt(12,a,t,l|2),e.elementType=D,e.lanes=r,e;case Q:return e=dt(13,a,t,l),e.elementType=Q,e.lanes=r,e;case q:return e=dt(19,a,t,l),e.elementType=q,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case _:case B:p=10;break e;case O:p=9;break e;case X:p=11;break e;case V:p=14;break e;case ae:p=16,n=null;break e}p=29,a=Error(c(130,e===null?"null":typeof e,"")),n=null}return t=dt(p,a,t,l),t.elementType=e,t.type=n,t.lanes=r,t}function an(e,t,a,n){return e=dt(7,e,n,t),e.lanes=a,e}function Zo(e,t,a){return e=dt(6,e,null,t),e.lanes=a,e}function Ko(e,t,a){return t=dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var qn=[],Gn=0,Il=null,er=0,zt=[],Et=0,nn=null,It=1,ea="";function ln(e,t){qn[Gn++]=er,qn[Gn++]=Il,Il=e,er=t}function Nd(e,t,a){zt[Et++]=It,zt[Et++]=ea,zt[Et++]=nn,nn=e;var n=It;e=ea;var l=32-ct(n)-1;n&=~(1<<l),a+=1;var r=32-ct(t)+l;if(30<r){var p=l-l%5;r=(n&(1<<p)-1).toString(32),n>>=p,l-=p,It=1<<32-ct(t)+l|a<<l|n,ea=r+e}else It=1<<r|a<<l|n,ea=e}function Jo(e){e.return!==null&&(ln(e,1),Nd(e,1,0))}function Po(e){for(;e===Il;)Il=qn[--Gn],qn[Gn]=null,er=qn[--Gn],qn[Gn]=null;for(;e===nn;)nn=zt[--Et],zt[Et]=null,ea=zt[--Et],zt[Et]=null,It=zt[--Et],zt[Et]=null}var Ie=null,Re=null,xe=!1,rn=null,Bt=!1,Wo=Error(c(519));function on(e){var t=Error(c(418,""));throw Bi(wt(t,e)),Wo}function $d(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[Pe]=e,t[et]=n,a){case"dialog":ce("cancel",t),ce("close",t);break;case"iframe":case"object":case"embed":ce("load",t);break;case"video":case"audio":for(a=0;a<sl.length;a++)ce(sl[a],t);break;case"source":ce("error",t);break;case"img":case"image":case"link":ce("error",t),ce("load",t);break;case"details":ce("toggle",t);break;case"input":ce("invalid",t),Pu(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),Hl(t);break;case"select":ce("invalid",t);break;case"textarea":ce("invalid",t),Fu(t,n.value,n.defaultValue,n.children),Hl(t)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Ip(t.textContent,a)?(n.popover!=null&&(ce("beforetoggle",t),ce("toggle",t)),n.onScroll!=null&&ce("scroll",t),n.onScrollEnd!=null&&ce("scrollend",t),n.onClick!=null&&(t.onclick=Nr),t=!0):t=!1,t||on(e)}function Ud(e){for(Ie=e.return;Ie;)switch(Ie.tag){case 5:case 13:Bt=!1;return;case 27:case 3:Bt=!0;return;default:Ie=Ie.return}}function Ui(e){if(e!==Ie)return!1;if(!xe)return Ud(e),xe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||pc(e.type,e.memoizedProps)),a=!a),a&&Re&&on(e),Ud(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){Re=Ot(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}Re=null}}else t===27?(t=Re,La(e.type)?(e=gc,gc=null,Re=e):Re=t):Re=Ie?Ot(e.stateNode.nextSibling):null;return!0}function _i(){Re=Ie=null,xe=!1}function _d(){var e=rn;return e!==null&&(it===null?it=e:it.push.apply(it,e),rn=null),e}function Bi(e){rn===null?rn=[e]:rn.push(e)}var Fo=Oe(null),sn=null,ta=null;function Ea(e,t,a){fe(Fo,t._currentValue),t._currentValue=a}function aa(e){e._currentValue=Fo.current,ze(Fo)}function Io(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function es(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var r=l.dependencies;if(r!==null){var p=l.child;r=r.firstContext;e:for(;r!==null;){var g=r;r=l;for(var S=0;S<t.length;S++)if(g.context===t[S]){r.lanes|=a,g=r.alternate,g!==null&&(g.lanes|=a),Io(r.return,a,e),n||(p=null);break e}r=g.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(c(341));p.lanes|=a,r=p.alternate,r!==null&&(r.lanes|=a),Io(p,a,e),p=null}else p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===e){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function Li(e,t,a,n){e=null;for(var l=t,r=!1;l!==null;){if(!r){if((l.flags&524288)!==0)r=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(c(387));if(p=p.memoizedProps,p!==null){var g=l.type;ut(l.pendingProps.value,p.value)||(e!==null?e.push(g):e=[g])}}else if(l===Ka.current){if(p=l.alternate,p===null)throw Error(c(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(hl):e=[hl])}l=l.return}e!==null&&es(t,e,a,n),t.flags|=262144}function tr(e){for(e=e.firstContext;e!==null;){if(!ut(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function cn(e){sn=e,ta=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function We(e){return Bd(sn,e)}function ar(e,t){return sn===null&&cn(e),Bd(e,t)}function Bd(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ta===null){if(e===null)throw Error(c(308));ta=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ta=ta.next=t;return a}var $m=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Um=i.unstable_scheduleCallback,_m=i.unstable_NormalPriority,Be={$$typeof:B,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ts(){return{controller:new $m,data:new Map,refCount:0}}function Hi(e){e.refCount--,e.refCount===0&&Um(_m,function(){e.controller.abort()})}var Yi=null,as=0,Xn=0,Qn=null;function Bm(e,t){if(Yi===null){var a=Yi=[];as=0,Xn=ic(),Qn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return as++,t.then(Ld,Ld),t}function Ld(){if(--as===0&&Yi!==null){Qn!==null&&(Qn.status="fulfilled");var e=Yi;Yi=null,Xn=0,Qn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Lm(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var Hd=$.S;$.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Bm(e,t),Hd!==null&&Hd(e,t)};var un=Oe(null);function ns(){var e=un.current;return e!==null?e:Se.pooledCache}function nr(e,t){t===null?fe(un,un.current):fe(un,t.pool)}function Yd(){var e=ns();return e===null?null:{parent:Be._currentValue,pool:e}}var qi=Error(c(460)),qd=Error(c(474)),ir=Error(c(542)),is={then:function(){}};function Gd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function lr(){}function Xd(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(lr,lr),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Vd(e),e;default:if(typeof t.status=="string")t.then(lr,lr);else{if(e=Se,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Vd(e),e}throw Gi=t,qi}}var Gi=null;function Qd(){if(Gi===null)throw Error(c(459));var e=Gi;return Gi=null,e}function Vd(e){if(e===qi||e===ir)throw Error(c(483))}var ja=!1;function ls(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ka(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ta(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(me&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=Wl(e),Cd(e,null,a),t}return Pl(e,n,t,a),Wl(e)}function Xi(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Lu(e,a)}}function os(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?l=r=p:r=r.next=p,a=a.next}while(a!==null);r===null?l=r=t:r=r.next=t}else l=r=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var ss=!1;function Qi(){if(ss){var e=Qn;if(e!==null)throw e}}function Vi(e,t,a,n){ss=!1;var l=e.updateQueue;ja=!1;var r=l.firstBaseUpdate,p=l.lastBaseUpdate,g=l.shared.pending;if(g!==null){l.shared.pending=null;var S=g,M=S.next;S.next=null,p===null?r=M:p.next=M,p=S;var L=e.alternate;L!==null&&(L=L.updateQueue,g=L.lastBaseUpdate,g!==p&&(g===null?L.firstBaseUpdate=M:g.next=M,L.lastBaseUpdate=S))}if(r!==null){var Y=l.baseState;p=0,L=M=S=null,g=r;do{var C=g.lane&-536870913,N=C!==g.lane;if(N?(de&C)===C:(n&C)===C){C!==0&&C===Xn&&(ss=!0),L!==null&&(L=L.next={lane:0,tag:g.tag,payload:g.payload,callback:null,next:null});e:{var I=e,P=g;C=t;var ve=a;switch(P.tag){case 1:if(I=P.payload,typeof I=="function"){Y=I.call(ve,Y,C);break e}Y=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=P.payload,C=typeof I=="function"?I.call(ve,Y,C):I,C==null)break e;Y=b({},Y,C);break e;case 2:ja=!0}}C=g.callback,C!==null&&(e.flags|=64,N&&(e.flags|=8192),N=l.callbacks,N===null?l.callbacks=[C]:N.push(C))}else N={lane:C,tag:g.tag,payload:g.payload,callback:g.callback,next:null},L===null?(M=L=N,S=Y):L=L.next=N,p|=C;if(g=g.next,g===null){if(g=l.shared.pending,g===null)break;N=g,g=N.next,N.next=null,l.lastBaseUpdate=N,l.shared.pending=null}}while(!0);L===null&&(S=Y),l.baseState=S,l.firstBaseUpdate=M,l.lastBaseUpdate=L,r===null&&(l.shared.lanes=0),$a|=p,e.lanes=p,e.memoizedState=Y}}function Zd(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function Kd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Zd(a[e],t)}var Vn=Oe(null),rr=Oe(0);function Jd(e,t){e=ca,fe(rr,e),fe(Vn,t),ca=e|t.baseLanes}function cs(){fe(rr,ca),fe(Vn,Vn.current)}function us(){ca=rr.current,ze(Vn),ze(rr)}var Aa=0,ne=null,be=null,$e=null,or=!1,Zn=!1,dn=!1,sr=0,Zi=0,Kn=null,Hm=0;function De(){throw Error(c(321))}function ds(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ut(e[a],t[a]))return!1;return!0}function fs(e,t,a,n,l,r){return Aa=r,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,$.H=e===null||e.memoizedState===null?Of:Nf,dn=!1,r=a(n,l),dn=!1,Zn&&(r=Wd(t,a,n,l)),Pd(e),r}function Pd(e){$.H=hr;var t=be!==null&&be.next!==null;if(Aa=0,$e=be=ne=null,or=!1,Zi=0,Kn=null,t)throw Error(c(300));e===null||Xe||(e=e.dependencies,e!==null&&tr(e)&&(Xe=!0))}function Wd(e,t,a,n){ne=e;var l=0;do{if(Zn&&(Kn=null),Zi=0,Zn=!1,25<=l)throw Error(c(301));if(l+=1,$e=be=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}$.H=Zm,r=t(a,n)}while(Zn);return r}function Ym(){var e=$.H,t=e.useState()[0];return t=typeof t.then=="function"?Ki(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(ne.flags|=1024),t}function ps(){var e=sr!==0;return sr=0,e}function hs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function xs(e){if(or){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}or=!1}Aa=0,$e=be=ne=null,Zn=!1,Zi=sr=0,Kn=null}function at(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $e===null?ne.memoizedState=$e=e:$e=$e.next=e,$e}function Ue(){if(be===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=$e===null?ne.memoizedState:$e.next;if(t!==null)$e=t,be=e;else{if(e===null)throw ne.alternate===null?Error(c(467)):Error(c(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},$e===null?ne.memoizedState=$e=e:$e=$e.next=e}return $e}function ms(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ki(e){var t=Zi;return Zi+=1,Kn===null&&(Kn=[]),e=Xd(Kn,e,t),t=ne,($e===null?t.memoizedState:$e.next)===null&&(t=t.alternate,$.H=t===null||t.memoizedState===null?Of:Nf),e}function cr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ki(e);if(e.$$typeof===B)return We(e)}throw Error(c(438,String(e)))}function gs(e){var t=null,a=ne.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=ne.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=ms(),ne.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=F;return t.index++,a}function na(e,t){return typeof t=="function"?t(e):t}function ur(e){var t=Ue();return bs(t,be,e)}function bs(e,t,a){var n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=a;var l=e.baseQueue,r=n.pending;if(r!==null){if(l!==null){var p=l.next;l.next=r.next,r.next=p}t.baseQueue=l=r,n.pending=null}if(r=e.baseState,l===null)e.memoizedState=r;else{t=l.next;var g=p=null,S=null,M=t,L=!1;do{var Y=M.lane&-536870913;if(Y!==M.lane?(de&Y)===Y:(Aa&Y)===Y){var C=M.revertLane;if(C===0)S!==null&&(S=S.next={lane:0,revertLane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),Y===Xn&&(L=!0);else if((Aa&C)===C){M=M.next,C===Xn&&(L=!0);continue}else Y={lane:0,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},S===null?(g=S=Y,p=r):S=S.next=Y,ne.lanes|=C,$a|=C;Y=M.action,dn&&a(r,Y),r=M.hasEagerState?M.eagerState:a(r,Y)}else C={lane:Y,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},S===null?(g=S=C,p=r):S=S.next=C,ne.lanes|=Y,$a|=Y;M=M.next}while(M!==null&&M!==t);if(S===null?p=r:S.next=g,!ut(r,e.memoizedState)&&(Xe=!0,L&&(a=Qn,a!==null)))throw a;e.memoizedState=r,e.baseState=p,e.baseQueue=S,n.lastRenderedState=r}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function ys(e){var t=Ue(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,r=t.memoizedState;if(l!==null){a.pending=null;var p=l=l.next;do r=e(r,p.action),p=p.next;while(p!==l);ut(r,t.memoizedState)||(Xe=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function Fd(e,t,a){var n=ne,l=Ue(),r=xe;if(r){if(a===void 0)throw Error(c(407));a=a()}else a=t();var p=!ut((be||l).memoizedState,a);p&&(l.memoizedState=a,Xe=!0),l=l.queue;var g=tf.bind(null,n,l,e);if(Ji(2048,8,g,[e]),l.getSnapshot!==t||p||$e!==null&&$e.memoizedState.tag&1){if(n.flags|=2048,Jn(9,dr(),ef.bind(null,n,l,a,t),null),Se===null)throw Error(c(349));r||(Aa&124)!==0||Id(n,t,a)}return a}function Id(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ne.updateQueue,t===null?(t=ms(),ne.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function ef(e,t,a,n){t.value=a,t.getSnapshot=n,af(t)&&nf(e)}function tf(e,t,a){return a(function(){af(t)&&nf(e)})}function af(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ut(e,a)}catch{return!0}}function nf(e){var t=Hn(e,2);t!==null&&mt(t,e,2)}function vs(e){var t=at();if(typeof e=="function"){var a=e;if(e=a(),dn){wa(!0);try{a()}finally{wa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:e},t}function lf(e,t,a,n){return e.baseState=a,bs(e,be,typeof n=="function"?n:na)}function qm(e,t,a,n,l){if(pr(e))throw Error(c(485));if(e=t.action,e!==null){var r={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){r.listeners.push(p)}};$.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,rf(t,r)):(r.next=a.next,t.pending=a.next=r)}}function rf(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var r=$.T,p={};$.T=p;try{var g=a(l,n),S=$.S;S!==null&&S(p,g),of(e,t,g)}catch(M){ws(e,t,M)}finally{$.T=r}}else try{r=a(l,n),of(e,t,r)}catch(M){ws(e,t,M)}}function of(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){sf(e,t,n)},function(n){return ws(e,t,n)}):sf(e,t,a)}function sf(e,t,a){t.status="fulfilled",t.value=a,cf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,rf(e,a)))}function ws(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,cf(t),t=t.next;while(t!==n)}e.action=null}function cf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function uf(e,t){return t}function df(e,t){if(xe){var a=Se.formState;if(a!==null){e:{var n=ne;if(xe){if(Re){t:{for(var l=Re,r=Bt;l.nodeType!==8;){if(!r){l=null;break t}if(l=Ot(l.nextSibling),l===null){l=null;break t}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){Re=Ot(l.nextSibling),n=l.data==="F!";break e}}on(n)}n=!1}n&&(t=a[0])}}return a=at(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uf,lastRenderedState:t},a.queue=n,a=Mf.bind(null,ne,n),n.dispatch=a,n=vs(!1),r=ks.bind(null,ne,!1,n.queue),n=at(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=qm.bind(null,ne,l,r,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function ff(e){var t=Ue();return pf(t,be,e)}function pf(e,t,a){if(t=bs(e,t,uf)[0],e=ur(na)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Ki(t)}catch(p){throw p===qi?ir:p}else n=t;t=Ue();var l=t.queue,r=l.dispatch;return a!==t.memoizedState&&(ne.flags|=2048,Jn(9,dr(),Gm.bind(null,l,a),null)),[n,r,e]}function Gm(e,t){e.action=t}function hf(e){var t=Ue(),a=be;if(a!==null)return pf(t,a,e);Ue(),t=t.memoizedState,a=Ue();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Jn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=ne.updateQueue,t===null&&(t=ms(),ne.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function dr(){return{destroy:void 0,resource:void 0}}function xf(){return Ue().memoizedState}function fr(e,t,a,n){var l=at();n=n===void 0?null:n,ne.flags|=e,l.memoizedState=Jn(1|t,dr(),a,n)}function Ji(e,t,a,n){var l=Ue();n=n===void 0?null:n;var r=l.memoizedState.inst;be!==null&&n!==null&&ds(n,be.memoizedState.deps)?l.memoizedState=Jn(t,r,a,n):(ne.flags|=e,l.memoizedState=Jn(1|t,r,a,n))}function mf(e,t){fr(8390656,8,e,t)}function gf(e,t){Ji(2048,8,e,t)}function bf(e,t){return Ji(4,2,e,t)}function yf(e,t){return Ji(4,4,e,t)}function vf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wf(e,t,a){a=a!=null?a.concat([e]):null,Ji(4,4,vf.bind(null,t,e),a)}function Ss(){}function Sf(e,t){var a=Ue();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&ds(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function zf(e,t){var a=Ue();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&ds(t,n[1]))return n[0];if(n=e(),dn){wa(!0);try{e()}finally{wa(!1)}}return a.memoizedState=[n,t],n}function zs(e,t,a){return a===void 0||(Aa&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=kp(),ne.lanes|=e,$a|=e,a)}function Ef(e,t,a,n){return ut(a,t)?a:Vn.current!==null?(e=zs(e,a,n),ut(e,t)||(Xe=!0),e):(Aa&42)===0?(Xe=!0,e.memoizedState=a):(e=kp(),ne.lanes|=e,$a|=e,t)}function jf(e,t,a,n,l){var r=G.p;G.p=r!==0&&8>r?r:8;var p=$.T,g={};$.T=g,ks(e,!1,t,a);try{var S=l(),M=$.S;if(M!==null&&M(g,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var L=Lm(S,n);Pi(e,t,L,xt(e))}else Pi(e,t,n,xt(e))}catch(Y){Pi(e,t,{then:function(){},status:"rejected",reason:Y},xt())}finally{G.p=r,$.T=p}}function Xm(){}function Es(e,t,a,n){if(e.tag!==5)throw Error(c(476));var l=kf(e).queue;jf(e,l,t,K,a===null?Xm:function(){return Tf(e),a(n)})}function kf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:K},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Tf(e){var t=kf(e).next.queue;Pi(e,t,{},xt())}function js(){return We(hl)}function Af(){return Ue().memoizedState}function Rf(){return Ue().memoizedState}function Qm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=xt();e=ka(a);var n=Ta(t,e,a);n!==null&&(mt(n,t,a),Xi(n,t,a)),t={cache:ts()},e.payload=t;return}t=t.return}}function Vm(e,t,a){var n=xt();a={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},pr(e)?Df(t,a):(a=Qo(e,t,a,n),a!==null&&(mt(a,e,n),Cf(a,t,n)))}function Mf(e,t,a){var n=xt();Pi(e,t,a,n)}function Pi(e,t,a,n){var l={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(pr(e))Df(t,l);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var p=t.lastRenderedState,g=r(p,a);if(l.hasEagerState=!0,l.eagerState=g,ut(g,p))return Pl(e,t,l,0),Se===null&&Jl(),!1}catch{}finally{}if(a=Qo(e,t,l,n),a!==null)return mt(a,e,n),Cf(a,t,n),!0}return!1}function ks(e,t,a,n){if(n={lane:2,revertLane:ic(),action:n,hasEagerState:!1,eagerState:null,next:null},pr(e)){if(t)throw Error(c(479))}else t=Qo(e,a,n,2),t!==null&&mt(t,e,2)}function pr(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function Df(e,t){Zn=or=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Cf(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Lu(e,a)}}var hr={readContext:We,use:cr,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useLayoutEffect:De,useInsertionEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useSyncExternalStore:De,useId:De,useHostTransitionStatus:De,useFormState:De,useActionState:De,useOptimistic:De,useMemoCache:De,useCacheRefresh:De},Of={readContext:We,use:cr,useCallback:function(e,t){return at().memoizedState=[e,t===void 0?null:t],e},useContext:We,useEffect:mf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,fr(4194308,4,vf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return fr(4194308,4,e,t)},useInsertionEffect:function(e,t){fr(4,2,e,t)},useMemo:function(e,t){var a=at();t=t===void 0?null:t;var n=e();if(dn){wa(!0);try{e()}finally{wa(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=at();if(a!==void 0){var l=a(t);if(dn){wa(!0);try{a(t)}finally{wa(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=Vm.bind(null,ne,e),[n.memoizedState,e]},useRef:function(e){var t=at();return e={current:e},t.memoizedState=e},useState:function(e){e=vs(e);var t=e.queue,a=Mf.bind(null,ne,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Ss,useDeferredValue:function(e,t){var a=at();return zs(a,e,t)},useTransition:function(){var e=vs(!1);return e=jf.bind(null,ne,e.queue,!0,!1),at().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=ne,l=at();if(xe){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),Se===null)throw Error(c(349));(de&124)!==0||Id(n,t,a)}l.memoizedState=a;var r={value:a,getSnapshot:t};return l.queue=r,mf(tf.bind(null,n,r,e),[e]),n.flags|=2048,Jn(9,dr(),ef.bind(null,n,r,a,t),null),a},useId:function(){var e=at(),t=Se.identifierPrefix;if(xe){var a=ea,n=It;a=(n&~(1<<32-ct(n)-1)).toString(32)+a,t="«"+t+"R"+a,a=sr++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=Hm++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:js,useFormState:df,useActionState:df,useOptimistic:function(e){var t=at();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=ks.bind(null,ne,!0,a),a.dispatch=t,[e,t]},useMemoCache:gs,useCacheRefresh:function(){return at().memoizedState=Qm.bind(null,ne)}},Nf={readContext:We,use:cr,useCallback:Sf,useContext:We,useEffect:gf,useImperativeHandle:wf,useInsertionEffect:bf,useLayoutEffect:yf,useMemo:zf,useReducer:ur,useRef:xf,useState:function(){return ur(na)},useDebugValue:Ss,useDeferredValue:function(e,t){var a=Ue();return Ef(a,be.memoizedState,e,t)},useTransition:function(){var e=ur(na)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Ki(e),t]},useSyncExternalStore:Fd,useId:Af,useHostTransitionStatus:js,useFormState:ff,useActionState:ff,useOptimistic:function(e,t){var a=Ue();return lf(a,be,e,t)},useMemoCache:gs,useCacheRefresh:Rf},Zm={readContext:We,use:cr,useCallback:Sf,useContext:We,useEffect:gf,useImperativeHandle:wf,useInsertionEffect:bf,useLayoutEffect:yf,useMemo:zf,useReducer:ys,useRef:xf,useState:function(){return ys(na)},useDebugValue:Ss,useDeferredValue:function(e,t){var a=Ue();return be===null?zs(a,e,t):Ef(a,be.memoizedState,e,t)},useTransition:function(){var e=ys(na)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Ki(e),t]},useSyncExternalStore:Fd,useId:Af,useHostTransitionStatus:js,useFormState:hf,useActionState:hf,useOptimistic:function(e,t){var a=Ue();return be!==null?lf(a,be,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:gs,useCacheRefresh:Rf},Pn=null,Wi=0;function xr(e){var t=Wi;return Wi+=1,Pn===null&&(Pn=[]),Xd(Pn,e,t)}function Fi(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function mr(e,t){throw t.$$typeof===E?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function $f(e){var t=e._init;return t(e._payload)}function Uf(e){function t(k,j){if(e){var R=k.deletions;R===null?(k.deletions=[j],k.flags|=16):R.push(j)}}function a(k,j){if(!e)return null;for(;j!==null;)t(k,j),j=j.sibling;return null}function n(k){for(var j=new Map;k!==null;)k.key!==null?j.set(k.key,k):j.set(k.index,k),k=k.sibling;return j}function l(k,j){return k=Ft(k,j),k.index=0,k.sibling=null,k}function r(k,j,R){return k.index=R,e?(R=k.alternate,R!==null?(R=R.index,R<j?(k.flags|=67108866,j):R):(k.flags|=67108866,j)):(k.flags|=1048576,j)}function p(k){return e&&k.alternate===null&&(k.flags|=67108866),k}function g(k,j,R,H){return j===null||j.tag!==6?(j=Zo(R,k.mode,H),j.return=k,j):(j=l(j,R),j.return=k,j)}function S(k,j,R,H){var Z=R.type;return Z===A?L(k,j,R.props.children,H,R.key):j!==null&&(j.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ae&&$f(Z)===j.type)?(j=l(j,R.props),Fi(j,R),j.return=k,j):(j=Fl(R.type,R.key,R.props,null,k.mode,H),Fi(j,R),j.return=k,j)}function M(k,j,R,H){return j===null||j.tag!==4||j.stateNode.containerInfo!==R.containerInfo||j.stateNode.implementation!==R.implementation?(j=Ko(R,k.mode,H),j.return=k,j):(j=l(j,R.children||[]),j.return=k,j)}function L(k,j,R,H,Z){return j===null||j.tag!==7?(j=an(R,k.mode,H,Z),j.return=k,j):(j=l(j,R),j.return=k,j)}function Y(k,j,R){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Zo(""+j,k.mode,R),j.return=k,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case z:return R=Fl(j.type,j.key,j.props,null,k.mode,R),Fi(R,j),R.return=k,R;case T:return j=Ko(j,k.mode,R),j.return=k,j;case ae:var H=j._init;return j=H(j._payload),Y(k,j,R)}if(Ye(j)||te(j))return j=an(j,k.mode,R,null),j.return=k,j;if(typeof j.then=="function")return Y(k,xr(j),R);if(j.$$typeof===B)return Y(k,ar(k,j),R);mr(k,j)}return null}function C(k,j,R,H){var Z=j!==null?j.key:null;if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return Z!==null?null:g(k,j,""+R,H);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case z:return R.key===Z?S(k,j,R,H):null;case T:return R.key===Z?M(k,j,R,H):null;case ae:return Z=R._init,R=Z(R._payload),C(k,j,R,H)}if(Ye(R)||te(R))return Z!==null?null:L(k,j,R,H,null);if(typeof R.then=="function")return C(k,j,xr(R),H);if(R.$$typeof===B)return C(k,j,ar(k,R),H);mr(k,R)}return null}function N(k,j,R,H,Z){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return k=k.get(R)||null,g(j,k,""+H,Z);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case z:return k=k.get(H.key===null?R:H.key)||null,S(j,k,H,Z);case T:return k=k.get(H.key===null?R:H.key)||null,M(j,k,H,Z);case ae:var oe=H._init;return H=oe(H._payload),N(k,j,R,H,Z)}if(Ye(H)||te(H))return k=k.get(R)||null,L(j,k,H,Z,null);if(typeof H.then=="function")return N(k,j,R,xr(H),Z);if(H.$$typeof===B)return N(k,j,R,ar(j,H),Z);mr(j,H)}return null}function I(k,j,R,H){for(var Z=null,oe=null,J=j,W=j=0,Ve=null;J!==null&&W<R.length;W++){J.index>W?(Ve=J,J=null):Ve=J.sibling;var pe=C(k,J,R[W],H);if(pe===null){J===null&&(J=Ve);break}e&&J&&pe.alternate===null&&t(k,J),j=r(pe,j,W),oe===null?Z=pe:oe.sibling=pe,oe=pe,J=Ve}if(W===R.length)return a(k,J),xe&&ln(k,W),Z;if(J===null){for(;W<R.length;W++)J=Y(k,R[W],H),J!==null&&(j=r(J,j,W),oe===null?Z=J:oe.sibling=J,oe=J);return xe&&ln(k,W),Z}for(J=n(J);W<R.length;W++)Ve=N(J,k,W,R[W],H),Ve!==null&&(e&&Ve.alternate!==null&&J.delete(Ve.key===null?W:Ve.key),j=r(Ve,j,W),oe===null?Z=Ve:oe.sibling=Ve,oe=Ve);return e&&J.forEach(function(Xa){return t(k,Xa)}),xe&&ln(k,W),Z}function P(k,j,R,H){if(R==null)throw Error(c(151));for(var Z=null,oe=null,J=j,W=j=0,Ve=null,pe=R.next();J!==null&&!pe.done;W++,pe=R.next()){J.index>W?(Ve=J,J=null):Ve=J.sibling;var Xa=C(k,J,pe.value,H);if(Xa===null){J===null&&(J=Ve);break}e&&J&&Xa.alternate===null&&t(k,J),j=r(Xa,j,W),oe===null?Z=Xa:oe.sibling=Xa,oe=Xa,J=Ve}if(pe.done)return a(k,J),xe&&ln(k,W),Z;if(J===null){for(;!pe.done;W++,pe=R.next())pe=Y(k,pe.value,H),pe!==null&&(j=r(pe,j,W),oe===null?Z=pe:oe.sibling=pe,oe=pe);return xe&&ln(k,W),Z}for(J=n(J);!pe.done;W++,pe=R.next())pe=N(J,k,W,pe.value,H),pe!==null&&(e&&pe.alternate!==null&&J.delete(pe.key===null?W:pe.key),j=r(pe,j,W),oe===null?Z=pe:oe.sibling=pe,oe=pe);return e&&J.forEach(function(Kg){return t(k,Kg)}),xe&&ln(k,W),Z}function ve(k,j,R,H){if(typeof R=="object"&&R!==null&&R.type===A&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case z:e:{for(var Z=R.key;j!==null;){if(j.key===Z){if(Z=R.type,Z===A){if(j.tag===7){a(k,j.sibling),H=l(j,R.props.children),H.return=k,k=H;break e}}else if(j.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ae&&$f(Z)===j.type){a(k,j.sibling),H=l(j,R.props),Fi(H,R),H.return=k,k=H;break e}a(k,j);break}else t(k,j);j=j.sibling}R.type===A?(H=an(R.props.children,k.mode,H,R.key),H.return=k,k=H):(H=Fl(R.type,R.key,R.props,null,k.mode,H),Fi(H,R),H.return=k,k=H)}return p(k);case T:e:{for(Z=R.key;j!==null;){if(j.key===Z)if(j.tag===4&&j.stateNode.containerInfo===R.containerInfo&&j.stateNode.implementation===R.implementation){a(k,j.sibling),H=l(j,R.children||[]),H.return=k,k=H;break e}else{a(k,j);break}else t(k,j);j=j.sibling}H=Ko(R,k.mode,H),H.return=k,k=H}return p(k);case ae:return Z=R._init,R=Z(R._payload),ve(k,j,R,H)}if(Ye(R))return I(k,j,R,H);if(te(R)){if(Z=te(R),typeof Z!="function")throw Error(c(150));return R=Z.call(R),P(k,j,R,H)}if(typeof R.then=="function")return ve(k,j,xr(R),H);if(R.$$typeof===B)return ve(k,j,ar(k,R),H);mr(k,R)}return typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint"?(R=""+R,j!==null&&j.tag===6?(a(k,j.sibling),H=l(j,R),H.return=k,k=H):(a(k,j),H=Zo(R,k.mode,H),H.return=k,k=H),p(k)):a(k,j)}return function(k,j,R,H){try{Wi=0;var Z=ve(k,j,R,H);return Pn=null,Z}catch(J){if(J===qi||J===ir)throw J;var oe=dt(29,J,null,k.mode);return oe.lanes=H,oe.return=k,oe}finally{}}}var Wn=Uf(!0),_f=Uf(!1),jt=Oe(null),Lt=null;function Ra(e){var t=e.alternate;fe(Le,Le.current&1),fe(jt,e),Lt===null&&(t===null||Vn.current!==null||t.memoizedState!==null)&&(Lt=e)}function Bf(e){if(e.tag===22){if(fe(Le,Le.current),fe(jt,e),Lt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Lt=e)}}else Ma()}function Ma(){fe(Le,Le.current),fe(jt,jt.current)}function ia(e){ze(jt),Lt===e&&(Lt=null),ze(Le)}var Le=Oe(0);function gr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||mc(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Ts(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:b({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var As={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=xt(),l=ka(n);l.payload=t,a!=null&&(l.callback=a),t=Ta(e,l,n),t!==null&&(mt(t,e,n),Xi(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=xt(),l=ka(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=Ta(e,l,n),t!==null&&(mt(t,e,n),Xi(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=xt(),n=ka(a);n.tag=2,t!=null&&(n.callback=t),t=Ta(e,n,a),t!==null&&(mt(t,e,a),Xi(t,e,a))}};function Lf(e,t,a,n,l,r,p){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,p):t.prototype&&t.prototype.isPureReactComponent?!Ni(a,n)||!Ni(l,r):!0}function Hf(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&As.enqueueReplaceState(t,t.state,null)}function fn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=b({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}var br=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}};function Yf(e){br(e)}function qf(e){}function Gf(e){br(e)}function yr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Xf(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Rs(e,t,a){return a=ka(a),a.tag=3,a.payload={element:null},a.callback=function(){yr(e,t)},a}function Qf(e){return e=ka(e),e.tag=3,e}function Vf(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var r=n.value;e.payload=function(){return l(r)},e.callback=function(){Xf(t,a,n)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(e.callback=function(){Xf(t,a,n),typeof l!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var g=n.stack;this.componentDidCatch(n.value,{componentStack:g!==null?g:""})})}function Km(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Li(t,a,l,!0),a=jt.current,a!==null){switch(a.tag){case 13:return Lt===null?Is():a.alternate===null&&Me===0&&(Me=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===is?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),tc(e,n,l)),!1;case 22:return a.flags|=65536,n===is?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),tc(e,n,l)),!1}throw Error(c(435,a.tag))}return tc(e,n,l),Is(),!1}if(xe)return t=jt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==Wo&&(e=Error(c(422),{cause:n}),Bi(wt(e,a)))):(n!==Wo&&(t=Error(c(423),{cause:n}),Bi(wt(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=wt(n,a),l=Rs(e.stateNode,n,l),os(e,l),Me!==4&&(Me=2)),!1;var r=Error(c(520),{cause:n});if(r=wt(r,a),ll===null?ll=[r]:ll.push(r),Me!==4&&(Me=2),t===null)return!0;n=wt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=Rs(a.stateNode,n,e),os(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ua===null||!Ua.has(r))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Qf(l),Vf(l,e,a,n),os(a,l),!1}a=a.return}while(a!==null);return!1}var Zf=Error(c(461)),Xe=!1;function Ze(e,t,a,n){t.child=e===null?_f(t,null,a,n):Wn(t,e.child,a,n)}function Kf(e,t,a,n,l){a=a.render;var r=t.ref;if("ref"in n){var p={};for(var g in n)g!=="ref"&&(p[g]=n[g])}else p=n;return cn(t),n=fs(e,t,a,p,r,l),g=ps(),e!==null&&!Xe?(hs(e,t,l),la(e,t,l)):(xe&&g&&Jo(t),t.flags|=1,Ze(e,t,n,l),t.child)}function Jf(e,t,a,n,l){if(e===null){var r=a.type;return typeof r=="function"&&!Vo(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Pf(e,t,r,n,l)):(e=Fl(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!_s(e,l)){var p=r.memoizedProps;if(a=a.compare,a=a!==null?a:Ni,a(p,n)&&e.ref===t.ref)return la(e,t,l)}return t.flags|=1,e=Ft(r,n),e.ref=t.ref,e.return=t,t.child=e}function Pf(e,t,a,n,l){if(e!==null){var r=e.memoizedProps;if(Ni(r,n)&&e.ref===t.ref)if(Xe=!1,t.pendingProps=n=r,_s(e,l))(e.flags&131072)!==0&&(Xe=!0);else return t.lanes=e.lanes,la(e,t,l)}return Ms(e,t,a,n,l)}function Wf(e,t,a){var n=t.pendingProps,l=n.children,r=e!==null?e.memoizedState:null;if(n.mode==="hidden"){if((t.flags&128)!==0){if(n=r!==null?r.baseLanes|a:a,e!==null){for(l=t.child=e.child,r=0;l!==null;)r=r|l.lanes|l.childLanes,l=l.sibling;t.childLanes=r&~n}else t.childLanes=0,t.child=null;return Ff(e,t,n,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&nr(t,r!==null?r.cachePool:null),r!==null?Jd(t,r):cs(),Bf(t);else return t.lanes=t.childLanes=536870912,Ff(e,t,r!==null?r.baseLanes|a:a,a)}else r!==null?(nr(t,r.cachePool),Jd(t,r),Ma(),t.memoizedState=null):(e!==null&&nr(t,null),cs(),Ma());return Ze(e,t,l,a),t.child}function Ff(e,t,a,n){var l=ns();return l=l===null?null:{parent:Be._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&nr(t,null),cs(),Bf(t),e!==null&&Li(e,t,n,!0),null}function vr(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Ms(e,t,a,n,l){return cn(t),a=fs(e,t,a,n,void 0,l),n=ps(),e!==null&&!Xe?(hs(e,t,l),la(e,t,l)):(xe&&n&&Jo(t),t.flags|=1,Ze(e,t,a,l),t.child)}function If(e,t,a,n,l,r){return cn(t),t.updateQueue=null,a=Wd(t,n,a,l),Pd(e),n=ps(),e!==null&&!Xe?(hs(e,t,r),la(e,t,r)):(xe&&n&&Jo(t),t.flags|=1,Ze(e,t,a,r),t.child)}function ep(e,t,a,n,l){if(cn(t),t.stateNode===null){var r=Yn,p=a.contextType;typeof p=="object"&&p!==null&&(r=We(p)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=As,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},ls(t),p=a.contextType,r.context=typeof p=="object"&&p!==null?We(p):Yn,r.state=t.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&(Ts(t,a,p,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(p=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),p!==r.state&&As.enqueueReplaceState(r,r.state,null),Vi(t,n,r,l),Qi(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var g=t.memoizedProps,S=fn(a,g);r.props=S;var M=r.context,L=a.contextType;p=Yn,typeof L=="object"&&L!==null&&(p=We(L));var Y=a.getDerivedStateFromProps;L=typeof Y=="function"||typeof r.getSnapshotBeforeUpdate=="function",g=t.pendingProps!==g,L||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(g||M!==p)&&Hf(t,r,n,p),ja=!1;var C=t.memoizedState;r.state=C,Vi(t,n,r,l),Qi(),M=t.memoizedState,g||C!==M||ja?(typeof Y=="function"&&(Ts(t,a,Y,n),M=t.memoizedState),(S=ja||Lf(t,a,S,n,C,M,p))?(L||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=M),r.props=n,r.state=M,r.context=p,n=S):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,rs(e,t),p=t.memoizedProps,L=fn(a,p),r.props=L,Y=t.pendingProps,C=r.context,M=a.contextType,S=Yn,typeof M=="object"&&M!==null&&(S=We(M)),g=a.getDerivedStateFromProps,(M=typeof g=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(p!==Y||C!==S)&&Hf(t,r,n,S),ja=!1,C=t.memoizedState,r.state=C,Vi(t,n,r,l),Qi();var N=t.memoizedState;p!==Y||C!==N||ja||e!==null&&e.dependencies!==null&&tr(e.dependencies)?(typeof g=="function"&&(Ts(t,a,g,n),N=t.memoizedState),(L=ja||Lf(t,a,L,n,C,N,S)||e!==null&&e.dependencies!==null&&tr(e.dependencies))?(M||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,N,S),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,N,S)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=N),r.props=n,r.state=N,r.context=S,n=L):(typeof r.componentDidUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,vr(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=Wn(t,e.child,null,l),t.child=Wn(t,null,a,l)):Ze(e,t,a,l),t.memoizedState=r.state,e=t.child):e=la(e,t,l),e}function tp(e,t,a,n){return _i(),t.flags|=256,Ze(e,t,a,n),t.child}var Ds={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cs(e){return{baseLanes:e,cachePool:Yd()}}function Os(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=kt),e}function ap(e,t,a){var n=t.pendingProps,l=!1,r=(t.flags&128)!==0,p;if((p=r)||(p=e!==null&&e.memoizedState===null?!1:(Le.current&2)!==0),p&&(l=!0,t.flags&=-129),p=(t.flags&32)!==0,t.flags&=-33,e===null){if(xe){if(l?Ra(t):Ma(),xe){var g=Re,S;if(S=g){e:{for(S=g,g=Bt;S.nodeType!==8;){if(!g){g=null;break e}if(S=Ot(S.nextSibling),S===null){g=null;break e}}g=S}g!==null?(t.memoizedState={dehydrated:g,treeContext:nn!==null?{id:It,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},S=dt(18,null,null,0),S.stateNode=g,S.return=t,t.child=S,Ie=t,Re=null,S=!0):S=!1}S||on(t)}if(g=t.memoizedState,g!==null&&(g=g.dehydrated,g!==null))return mc(g)?t.lanes=32:t.lanes=536870912,null;ia(t)}return g=n.children,n=n.fallback,l?(Ma(),l=t.mode,g=wr({mode:"hidden",children:g},l),n=an(n,l,a,null),g.return=t,n.return=t,g.sibling=n,t.child=g,l=t.child,l.memoizedState=Cs(a),l.childLanes=Os(e,p,a),t.memoizedState=Ds,n):(Ra(t),Ns(t,g))}if(S=e.memoizedState,S!==null&&(g=S.dehydrated,g!==null)){if(r)t.flags&256?(Ra(t),t.flags&=-257,t=$s(e,t,a)):t.memoizedState!==null?(Ma(),t.child=e.child,t.flags|=128,t=null):(Ma(),l=n.fallback,g=t.mode,n=wr({mode:"visible",children:n.children},g),l=an(l,g,a,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,Wn(t,e.child,null,a),n=t.child,n.memoizedState=Cs(a),n.childLanes=Os(e,p,a),t.memoizedState=Ds,t=l);else if(Ra(t),mc(g)){if(p=g.nextSibling&&g.nextSibling.dataset,p)var M=p.dgst;p=M,n=Error(c(419)),n.stack="",n.digest=p,Bi({value:n,source:null,stack:null}),t=$s(e,t,a)}else if(Xe||Li(e,t,a,!1),p=(a&e.childLanes)!==0,Xe||p){if(p=Se,p!==null&&(n=a&-a,n=(n&42)!==0?1:go(n),n=(n&(p.suspendedLanes|a))!==0?0:n,n!==0&&n!==S.retryLane))throw S.retryLane=n,Hn(e,n),mt(p,e,n),Zf;g.data==="$?"||Is(),t=$s(e,t,a)}else g.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=S.treeContext,Re=Ot(g.nextSibling),Ie=t,xe=!0,rn=null,Bt=!1,e!==null&&(zt[Et++]=It,zt[Et++]=ea,zt[Et++]=nn,It=e.id,ea=e.overflow,nn=t),t=Ns(t,n.children),t.flags|=4096);return t}return l?(Ma(),l=n.fallback,g=t.mode,S=e.child,M=S.sibling,n=Ft(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,M!==null?l=Ft(M,l):(l=an(l,g,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,g=e.child.memoizedState,g===null?g=Cs(a):(S=g.cachePool,S!==null?(M=Be._currentValue,S=S.parent!==M?{parent:M,pool:M}:S):S=Yd(),g={baseLanes:g.baseLanes|a,cachePool:S}),l.memoizedState=g,l.childLanes=Os(e,p,a),t.memoizedState=Ds,n):(Ra(t),a=e.child,e=a.sibling,a=Ft(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(p=t.deletions,p===null?(t.deletions=[e],t.flags|=16):p.push(e)),t.child=a,t.memoizedState=null,a)}function Ns(e,t){return t=wr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function wr(e,t){return e=dt(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function $s(e,t,a){return Wn(t,e.child,null,a),e=Ns(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function np(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Io(e.return,t,a)}function Us(e,t,a,n,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=l)}function ip(e,t,a){var n=t.pendingProps,l=n.revealOrder,r=n.tail;if(Ze(e,t,n.children,a),n=Le.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&np(e,a,t);else if(e.tag===19)np(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}switch(fe(Le,n),l){case"forwards":for(a=t.child,l=null;a!==null;)e=a.alternate,e!==null&&gr(e)===null&&(l=a),a=a.sibling;a=l,a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Us(t,!1,l,a,r);break;case"backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&gr(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Us(t,!0,a,null,r);break;case"together":Us(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function la(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),$a|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Li(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=Ft(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ft(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function _s(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&tr(e)))}function Jm(e,t,a){switch(t.tag){case 3:ba(t,t.stateNode.containerInfo),Ea(t,Be,e.memoizedState.cache),_i();break;case 27:case 5:Ja(t);break;case 4:ba(t,t.stateNode.containerInfo);break;case 10:Ea(t,t.type,t.memoizedProps.value);break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Ra(t),t.flags|=128,null):(a&t.child.childLanes)!==0?ap(e,t,a):(Ra(t),e=la(e,t,a),e!==null?e.sibling:null);Ra(t);break;case 19:var l=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Li(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return ip(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),fe(Le,Le.current),n)break;return null;case 22:case 23:return t.lanes=0,Wf(e,t,a);case 24:Ea(t,Be,e.memoizedState.cache)}return la(e,t,a)}function lp(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Xe=!0;else{if(!_s(e,a)&&(t.flags&128)===0)return Xe=!1,Jm(e,t,a);Xe=(e.flags&131072)!==0}else Xe=!1,xe&&(t.flags&1048576)!==0&&Nd(t,er,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var n=t.elementType,l=n._init;if(n=l(n._payload),t.type=n,typeof n=="function")Vo(n)?(e=fn(n,e),t.tag=1,t=ep(null,t,n,e,a)):(t.tag=0,t=Ms(null,t,n,e,a));else{if(n!=null){if(l=n.$$typeof,l===X){t.tag=11,t=Kf(null,t,n,e,a);break e}else if(l===V){t.tag=14,t=Jf(null,t,n,e,a);break e}}throw t=He(n)||n,Error(c(306,t,""))}}return t;case 0:return Ms(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=fn(n,t.pendingProps),ep(e,t,n,l,a);case 3:e:{if(ba(t,t.stateNode.containerInfo),e===null)throw Error(c(387));n=t.pendingProps;var r=t.memoizedState;l=r.element,rs(e,t),Vi(t,n,null,a);var p=t.memoizedState;if(n=p.cache,Ea(t,Be,n),n!==r.cache&&es(t,[Be],a,!0),Qi(),n=p.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:p.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=tp(e,t,n,a);break e}else if(n!==l){l=wt(Error(c(424)),t),Bi(l),t=tp(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Re=Ot(e.firstChild),Ie=t,xe=!0,rn=null,Bt=!0,a=_f(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(_i(),n===l){t=la(e,t,a);break e}Ze(e,t,n,a)}t=t.child}return t;case 26:return vr(e,t),e===null?(a=ch(t.type,null,t.pendingProps,null))?t.memoizedState=a:xe||(a=t.type,e=t.pendingProps,n=$r(Ut.current).createElement(a),n[Pe]=t,n[et]=e,Je(n,a,e),Ge(n),t.stateNode=n):t.memoizedState=ch(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ja(t),e===null&&xe&&(n=t.stateNode=rh(t.type,t.pendingProps,Ut.current),Ie=t,Bt=!0,l=Re,La(t.type)?(gc=l,Re=Ot(n.firstChild)):Re=l),Ze(e,t,t.pendingProps.children,a),vr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&xe&&((l=n=Re)&&(n=zg(n,t.type,t.pendingProps,Bt),n!==null?(t.stateNode=n,Ie=t,Re=Ot(n.firstChild),Bt=!1,l=!0):l=!1),l||on(t)),Ja(t),l=t.type,r=t.pendingProps,p=e!==null?e.memoizedProps:null,n=r.children,pc(l,r)?n=null:p!==null&&pc(l,p)&&(t.flags|=32),t.memoizedState!==null&&(l=fs(e,t,Ym,null,null,a),hl._currentValue=l),vr(e,t),Ze(e,t,n,a),t.child;case 6:return e===null&&xe&&((e=a=Re)&&(a=Eg(a,t.pendingProps,Bt),a!==null?(t.stateNode=a,Ie=t,Re=null,e=!0):e=!1),e||on(t)),null;case 13:return ap(e,t,a);case 4:return ba(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Wn(t,null,n,a):Ze(e,t,n,a),t.child;case 11:return Kf(e,t,t.type,t.pendingProps,a);case 7:return Ze(e,t,t.pendingProps,a),t.child;case 8:return Ze(e,t,t.pendingProps.children,a),t.child;case 12:return Ze(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Ea(t,t.type,n.value),Ze(e,t,n.children,a),t.child;case 9:return l=t.type._context,n=t.pendingProps.children,cn(t),l=We(l),n=n(l),t.flags|=1,Ze(e,t,n,a),t.child;case 14:return Jf(e,t,t.type,t.pendingProps,a);case 15:return Pf(e,t,t.type,t.pendingProps,a);case 19:return ip(e,t,a);case 31:return n=t.pendingProps,a=t.mode,n={mode:n.mode,children:n.children},e===null?(a=wr(n,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Ft(e.child,n),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return Wf(e,t,a);case 24:return cn(t),n=We(Be),e===null?(l=ns(),l===null&&(l=Se,r=ts(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=a),l=r),t.memoizedState={parent:n,cache:l},ls(t),Ea(t,Be,l)):((e.lanes&a)!==0&&(rs(e,t),Vi(t,null,null,a),Qi()),l=e.memoizedState,r=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Ea(t,Be,n)):(n=r.cache,Ea(t,Be,n),n!==l.cache&&es(t,[Be],a,!0))),Ze(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function ra(e){e.flags|=4}function rp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!hh(t)){if(t=jt.current,t!==null&&((de&4194048)===de?Lt!==null:(de&62914560)!==de&&(de&536870912)===0||t!==Lt))throw Gi=is,qd;e.flags|=8192}}function Sr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?_u():536870912,e.lanes|=t,ti|=t)}function Ii(e,t){if(!xe)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Pm(e,t,a){var n=t.pendingProps;switch(Po(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Te(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),aa(Be),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ui(t)?ra(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,_d())),Te(t),null;case 26:return a=t.memoizedState,e===null?(ra(t),a!==null?(Te(t),rp(t,a)):(Te(t),t.flags&=-16777217)):a?a!==e.memoizedState?(ra(t),Te(t),rp(t,a)):(Te(t),t.flags&=-16777217):(e.memoizedProps!==n&&ra(t),Te(t),t.flags&=-16777217),null;case 27:ya(t),a=Ut.current;var l=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ra(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Te(t),null}e=Ne.current,Ui(t)?$d(t):(e=rh(l,n,a),t.stateNode=e,ra(t))}return Te(t),null;case 5:if(ya(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ra(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Te(t),null}if(e=Ne.current,Ui(t))$d(t);else{switch(l=$r(Ut.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof n.is=="string"?l.createElement("select",{is:n.is}):l.createElement("select"),n.multiple?e.multiple=!0:n.size&&(e.size=n.size);break;default:e=typeof n.is=="string"?l.createElement(a,{is:n.is}):l.createElement(a)}}e[Pe]=t,e[et]=n;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(Je(e,a,n),a){case"button":case"input":case"select":case"textarea":e=!!n.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&ra(t)}}return Te(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&ra(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(e=Ut.current,Ui(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=Ie,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[Pe]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Ip(e.nodeValue,a)),e||on(t)}else e=$r(e).createTextNode(n),e[Pe]=t,t.stateNode=e}return Te(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ui(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(c(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(c(317));l[Pe]=t}else _i(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),l=!1}else l=_d(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(ia(t),t):(ia(t),null)}if(ia(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=n!==null,e=e!==null&&e.memoizedState!==null,a){n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool);var r=null;n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==l&&(n.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),Sr(t,t.updateQueue),Te(t),null;case 4:return _t(),e===null&&sc(t.stateNode.containerInfo),Te(t),null;case 10:return aa(t.type),Te(t),null;case 19:if(ze(Le),l=t.memoizedState,l===null)return Te(t),null;if(n=(t.flags&128)!==0,r=l.rendering,r===null)if(n)Ii(l,!1);else{if(Me!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=gr(e),r!==null){for(t.flags|=128,Ii(l,!1),e=r.updateQueue,t.updateQueue=e,Sr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Od(a,e),a=a.sibling;return fe(Le,Le.current&1|2),t.child}e=e.sibling}l.tail!==null&&ot()>jr&&(t.flags|=128,n=!0,Ii(l,!1),t.lanes=4194304)}else{if(!n)if(e=gr(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Sr(t,e),Ii(l,!0),l.tail===null&&l.tailMode==="hidden"&&!r.alternate&&!xe)return Te(t),null}else 2*ot()-l.renderingStartTime>jr&&a!==536870912&&(t.flags|=128,n=!0,Ii(l,!1),t.lanes=4194304);l.isBackwards?(r.sibling=t.child,t.child=r):(e=l.last,e!==null?e.sibling=r:t.child=r,l.last=r)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=ot(),t.sibling=null,e=Le.current,fe(Le,n?e&1|2:e&1),t):(Te(t),null);case 22:case 23:return ia(t),us(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),a=t.updateQueue,a!==null&&Sr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&ze(un),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),aa(Be),Te(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function Wm(e,t){switch(Po(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return aa(Be),_t(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ya(t),null;case 13:if(ia(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));_i()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ze(Le),null;case 4:return _t(),null;case 10:return aa(t.type),null;case 22:case 23:return ia(t),us(),e!==null&&ze(un),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return aa(Be),null;case 25:return null;default:return null}}function op(e,t){switch(Po(t),t.tag){case 3:aa(Be),_t();break;case 26:case 27:case 5:ya(t);break;case 4:_t();break;case 13:ia(t);break;case 19:ze(Le);break;case 10:aa(t.type);break;case 22:case 23:ia(t),us(),e!==null&&ze(un);break;case 24:aa(Be)}}function el(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var r=a.create,p=a.inst;n=r(),p.destroy=n}a=a.next}while(a!==l)}}catch(g){we(t,t.return,g)}}function Da(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var r=l.next;n=r;do{if((n.tag&e)===e){var p=n.inst,g=p.destroy;if(g!==void 0){p.destroy=void 0,l=t;var S=a,M=g;try{M()}catch(L){we(l,S,L)}}}n=n.next}while(n!==r)}}catch(L){we(t,t.return,L)}}function sp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Kd(t,a)}catch(n){we(e,e.return,n)}}}function cp(e,t,a){a.props=fn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){we(e,t,n)}}function tl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(l){we(e,t,l)}}function Ht(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){we(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){we(e,t,l)}else a.current=null}function up(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){we(e,e.return,l)}}function Bs(e,t,a){try{var n=e.stateNode;bg(n,e.type,a,t),n[et]=t}catch(l){we(e,e.return,l)}}function dp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&La(e.type)||e.tag===4}function Ls(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||dp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&La(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hs(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Nr));else if(n!==4&&(n===27&&La(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Hs(e,t,a),e=e.sibling;e!==null;)Hs(e,t,a),e=e.sibling}function zr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&La(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(zr(e,t,a),e=e.sibling;e!==null;)zr(e,t,a),e=e.sibling}function fp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Je(t,n,a),t[Pe]=e,t[et]=a}catch(r){we(e,e.return,r)}}var oa=!1,Ce=!1,Ys=!1,pp=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function Fm(e,t){if(e=e.containerInfo,dc=Yr,e=zd(e),Lo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var l=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var p=0,g=-1,S=-1,M=0,L=0,Y=e,C=null;t:for(;;){for(var N;Y!==a||l!==0&&Y.nodeType!==3||(g=p+l),Y!==r||n!==0&&Y.nodeType!==3||(S=p+n),Y.nodeType===3&&(p+=Y.nodeValue.length),(N=Y.firstChild)!==null;)C=Y,Y=N;for(;;){if(Y===e)break t;if(C===a&&++M===l&&(g=p),C===r&&++L===n&&(S=p),(N=Y.nextSibling)!==null)break;Y=C,C=Y.parentNode}Y=N}a=g===-1||S===-1?null:{start:g,end:S}}else a=null}a=a||{start:0,end:0}}else a=null;for(fc={focusedElem:e,selectionRange:a},Yr=!1,Qe=t;Qe!==null;)if(t=Qe,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Qe=e;else for(;Qe!==null;){switch(t=Qe,r=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,a=t,l=r.memoizedProps,r=r.memoizedState,n=a.stateNode;try{var I=fn(a.type,l,a.elementType===a.type);e=n.getSnapshotBeforeUpdate(I,r),n.__reactInternalSnapshotBeforeUpdate=e}catch(P){we(a,a.return,P)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)xc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":xc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,Qe=e;break}Qe=t.return}}function hp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ca(e,a),n&4&&el(5,a);break;case 1:if(Ca(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(p){we(a,a.return,p)}else{var l=fn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(p){we(a,a.return,p)}}n&64&&sp(a),n&512&&tl(a,a.return);break;case 3:if(Ca(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Kd(e,t)}catch(p){we(a,a.return,p)}}break;case 27:t===null&&n&4&&fp(a);case 26:case 5:Ca(e,a),t===null&&n&4&&up(a),n&512&&tl(a,a.return);break;case 12:Ca(e,a);break;case 13:Ca(e,a),n&4&&gp(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=og.bind(null,a),jg(e,a))));break;case 22:if(n=a.memoizedState!==null||oa,!n){t=t!==null&&t.memoizedState!==null||Ce,l=oa;var r=Ce;oa=n,(Ce=t)&&!r?Oa(e,a,(a.subtreeFlags&8772)!==0):Ca(e,a),oa=l,Ce=r}break;case 30:break;default:Ca(e,a)}}function xp(e){var t=e.alternate;t!==null&&(e.alternate=null,xp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&vo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var je=null,nt=!1;function sa(e,t,a){for(a=a.child;a!==null;)mp(e,t,a),a=a.sibling}function mp(e,t,a){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(Si,a)}catch{}switch(a.tag){case 26:Ce||Ht(a,t),sa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ce||Ht(a,t);var n=je,l=nt;La(a.type)&&(je=a.stateNode,nt=!1),sa(e,t,a),ul(a.stateNode),je=n,nt=l;break;case 5:Ce||Ht(a,t);case 6:if(n=je,l=nt,je=null,sa(e,t,a),je=n,nt=l,je!==null)if(nt)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(a.stateNode)}catch(r){we(a,t,r)}else try{je.removeChild(a.stateNode)}catch(r){we(a,t,r)}break;case 18:je!==null&&(nt?(e=je,ih(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),bl(e)):ih(je,a.stateNode));break;case 4:n=je,l=nt,je=a.stateNode.containerInfo,nt=!0,sa(e,t,a),je=n,nt=l;break;case 0:case 11:case 14:case 15:Ce||Da(2,a,t),Ce||Da(4,a,t),sa(e,t,a);break;case 1:Ce||(Ht(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&cp(a,t,n)),sa(e,t,a);break;case 21:sa(e,t,a);break;case 22:Ce=(n=Ce)||a.memoizedState!==null,sa(e,t,a),Ce=n;break;default:sa(e,t,a)}}function gp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{bl(e)}catch(a){we(t,t.return,a)}}function Im(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new pp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new pp),t;default:throw Error(c(435,e.tag))}}function qs(e,t){var a=Im(e);t.forEach(function(n){var l=sg.bind(null,e,n);a.has(n)||(a.add(n),n.then(l,l))})}function ft(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n],r=e,p=t,g=p;e:for(;g!==null;){switch(g.tag){case 27:if(La(g.type)){je=g.stateNode,nt=!1;break e}break;case 5:je=g.stateNode,nt=!1;break e;case 3:case 4:je=g.stateNode.containerInfo,nt=!0;break e}g=g.return}if(je===null)throw Error(c(160));mp(r,p,l),je=null,nt=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)bp(t,e),t=t.sibling}var Ct=null;function bp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ft(t,e),pt(e),n&4&&(Da(3,e,e.return),el(3,e),Da(5,e,e.return));break;case 1:ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),n&64&&oa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var l=Ct;if(ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),n&4){var r=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,l=l.ownerDocument||l;t:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[ji]||r[Pe]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Je(r,n,a),r[Pe]=e,Ge(r),n=r;break e;case"link":var p=fh("link","href",l).get(n+(a.href||""));if(p){for(var g=0;g<p.length;g++)if(r=p[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){p.splice(g,1);break t}}r=l.createElement(n),Je(r,n,a),l.head.appendChild(r);break;case"meta":if(p=fh("meta","content",l).get(n+(a.content||""))){for(g=0;g<p.length;g++)if(r=p[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){p.splice(g,1);break t}}r=l.createElement(n),Je(r,n,a),l.head.appendChild(r);break;default:throw Error(c(468,n))}r[Pe]=e,Ge(r),n=r}e.stateNode=n}else ph(l,e.type,e.stateNode);else e.stateNode=dh(l,n,e.memoizedProps);else r!==n?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,n===null?ph(l,e.type,e.stateNode):dh(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Bs(e,e.memoizedProps,a.memoizedProps)}break;case 27:ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),a!==null&&n&4&&Bs(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),e.flags&32){l=e.stateNode;try{On(l,"")}catch(N){we(e,e.return,N)}}n&4&&e.stateNode!=null&&(l=e.memoizedProps,Bs(e,l,a!==null?a.memoizedProps:l)),n&1024&&(Ys=!0);break;case 6:if(ft(t,e),pt(e),n&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(N){we(e,e.return,N)}}break;case 3:if(Br=null,l=Ct,Ct=Ur(t.containerInfo),ft(t,e),Ct=l,pt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{bl(t.containerInfo)}catch(N){we(e,e.return,N)}Ys&&(Ys=!1,yp(e));break;case 4:n=Ct,Ct=Ur(e.stateNode.containerInfo),ft(t,e),pt(e),Ct=n;break;case 12:ft(t,e),pt(e);break;case 13:ft(t,e),pt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ks=ot()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,qs(e,n)));break;case 22:l=e.memoizedState!==null;var S=a!==null&&a.memoizedState!==null,M=oa,L=Ce;if(oa=M||l,Ce=L||S,ft(t,e),Ce=L,oa=M,pt(e),n&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(a===null||S||oa||Ce||pn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){S=a=t;try{if(r=S.stateNode,l)p=r.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none";else{g=S.stateNode;var Y=S.memoizedProps.style,C=Y!=null&&Y.hasOwnProperty("display")?Y.display:null;g.style.display=C==null||typeof C=="boolean"?"":(""+C).trim()}}catch(N){we(S,S.return,N)}}}else if(t.tag===6){if(a===null){S=t;try{S.stateNode.nodeValue=l?"":S.memoizedProps}catch(N){we(S,S.return,N)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,qs(e,a))));break;case 19:ft(t,e),pt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,qs(e,n)));break;case 30:break;case 21:break;default:ft(t,e),pt(e)}}function pt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(dp(n)){a=n;break}n=n.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var l=a.stateNode,r=Ls(e);zr(e,r,l);break;case 5:var p=a.stateNode;a.flags&32&&(On(p,""),a.flags&=-33);var g=Ls(e);zr(e,g,p);break;case 3:case 4:var S=a.stateNode.containerInfo,M=Ls(e);Hs(e,M,S);break;default:throw Error(c(161))}}catch(L){we(e,e.return,L)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ca(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hp(e,t.alternate,t),t=t.sibling}function pn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Da(4,t,t.return),pn(t);break;case 1:Ht(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&cp(t,t.return,a),pn(t);break;case 27:ul(t.stateNode);case 26:case 5:Ht(t,t.return),pn(t);break;case 22:t.memoizedState===null&&pn(t);break;case 30:pn(t);break;default:pn(t)}e=e.sibling}}function Oa(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,l=e,r=t,p=r.flags;switch(r.tag){case 0:case 11:case 15:Oa(l,r,a),el(4,r);break;case 1:if(Oa(l,r,a),n=r,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(M){we(n,n.return,M)}if(n=r,l=n.updateQueue,l!==null){var g=n.stateNode;try{var S=l.shared.hiddenCallbacks;if(S!==null)for(l.shared.hiddenCallbacks=null,l=0;l<S.length;l++)Zd(S[l],g)}catch(M){we(n,n.return,M)}}a&&p&64&&sp(r),tl(r,r.return);break;case 27:fp(r);case 26:case 5:Oa(l,r,a),a&&n===null&&p&4&&up(r),tl(r,r.return);break;case 12:Oa(l,r,a);break;case 13:Oa(l,r,a),a&&p&4&&gp(l,r);break;case 22:r.memoizedState===null&&Oa(l,r,a),tl(r,r.return);break;case 30:break;default:Oa(l,r,a)}t=t.sibling}}function Gs(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Hi(a))}function Xs(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hi(e))}function Yt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)vp(e,t,a,n),t=t.sibling}function vp(e,t,a,n){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Yt(e,t,a,n),l&2048&&el(9,t);break;case 1:Yt(e,t,a,n);break;case 3:Yt(e,t,a,n),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hi(e)));break;case 12:if(l&2048){Yt(e,t,a,n),e=t.stateNode;try{var r=t.memoizedProps,p=r.id,g=r.onPostCommit;typeof g=="function"&&g(p,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(S){we(t,t.return,S)}}else Yt(e,t,a,n);break;case 13:Yt(e,t,a,n);break;case 23:break;case 22:r=t.stateNode,p=t.alternate,t.memoizedState!==null?r._visibility&2?Yt(e,t,a,n):al(e,t):r._visibility&2?Yt(e,t,a,n):(r._visibility|=2,Fn(e,t,a,n,(t.subtreeFlags&10256)!==0)),l&2048&&Gs(p,t);break;case 24:Yt(e,t,a,n),l&2048&&Xs(t.alternate,t);break;default:Yt(e,t,a,n)}}function Fn(e,t,a,n,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var r=e,p=t,g=a,S=n,M=p.flags;switch(p.tag){case 0:case 11:case 15:Fn(r,p,g,S,l),el(8,p);break;case 23:break;case 22:var L=p.stateNode;p.memoizedState!==null?L._visibility&2?Fn(r,p,g,S,l):al(r,p):(L._visibility|=2,Fn(r,p,g,S,l)),l&&M&2048&&Gs(p.alternate,p);break;case 24:Fn(r,p,g,S,l),l&&M&2048&&Xs(p.alternate,p);break;default:Fn(r,p,g,S,l)}t=t.sibling}}function al(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:al(a,n),l&2048&&Gs(n.alternate,n);break;case 24:al(a,n),l&2048&&Xs(n.alternate,n);break;default:al(a,n)}t=t.sibling}}var nl=8192;function In(e){if(e.subtreeFlags&nl)for(e=e.child;e!==null;)wp(e),e=e.sibling}function wp(e){switch(e.tag){case 26:In(e),e.flags&nl&&e.memoizedState!==null&&Bg(Ct,e.memoizedState,e.memoizedProps);break;case 5:In(e);break;case 3:case 4:var t=Ct;Ct=Ur(e.stateNode.containerInfo),In(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=nl,nl=16777216,In(e),nl=t):In(e));break;default:In(e)}}function Sp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function il(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Qe=n,Ep(n,e)}Sp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)zp(e),e=e.sibling}function zp(e){switch(e.tag){case 0:case 11:case 15:il(e),e.flags&2048&&Da(9,e,e.return);break;case 3:il(e);break;case 12:il(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Er(e)):il(e);break;default:il(e)}}function Er(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Qe=n,Ep(n,e)}Sp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Da(8,t,t.return),Er(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Er(t));break;default:Er(t)}e=e.sibling}}function Ep(e,t){for(;Qe!==null;){var a=Qe;switch(a.tag){case 0:case 11:case 15:Da(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Hi(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Qe=n;else e:for(a=e;Qe!==null;){n=Qe;var l=n.sibling,r=n.return;if(xp(n),n===a){Qe=null;break e}if(l!==null){l.return=r,Qe=l;break e}Qe=r}}}var eg={getCacheForType:function(e){var t=We(Be),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},tg=typeof WeakMap=="function"?WeakMap:Map,me=0,Se=null,se=null,de=0,ge=0,ht=null,Na=!1,ei=!1,Qs=!1,ca=0,Me=0,$a=0,hn=0,Vs=0,kt=0,ti=0,ll=null,it=null,Zs=!1,Ks=0,jr=1/0,kr=null,Ua=null,Ke=0,_a=null,ai=null,ni=0,Js=0,Ps=null,jp=null,rl=0,Ws=null;function xt(){if((me&2)!==0&&de!==0)return de&-de;if($.T!==null){var e=Xn;return e!==0?e:ic()}return Hu()}function kp(){kt===0&&(kt=(de&536870912)===0||xe?Uu():536870912);var e=jt.current;return e!==null&&(e.flags|=32),kt}function mt(e,t,a){(e===Se&&(ge===2||ge===9)||e.cancelPendingCommit!==null)&&(ii(e,0),Ba(e,de,kt,!1)),Ei(e,a),((me&2)===0||e!==Se)&&(e===Se&&((me&2)===0&&(hn|=a),Me===4&&Ba(e,de,kt,!1)),qt(e))}function Tp(e,t,a){if((me&6)!==0)throw Error(c(327));var n=!a&&(t&124)===0&&(t&e.expiredLanes)===0||zi(e,t),l=n?ig(e,t):ec(e,t,!0),r=n;do{if(l===0){ei&&!n&&Ba(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!ag(a)){l=ec(e,t,!1),r=!1;continue}if(l===2){if(r=t,e.errorRecoveryDisabledLanes&r)var p=0;else p=e.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){t=p;e:{var g=e;l=ll;var S=g.current.memoizedState.isDehydrated;if(S&&(ii(g,p).flags|=256),p=ec(g,p,!1),p!==2){if(Qs&&!S){g.errorRecoveryDisabledLanes|=r,hn|=r,l=4;break e}r=it,it=l,r!==null&&(it===null?it=r:it.push.apply(it,r))}l=p}if(r=!1,l!==2)continue}}if(l===1){ii(e,0),Ba(e,t,0,!0);break}e:{switch(n=e,r=l,r){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:Ba(n,t,kt,!Na);break e;case 2:it=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(l=Ks+300-ot(),10<l)){if(Ba(n,t,kt,!Na),_l(n,0,!0)!==0)break e;n.timeoutHandle=ah(Ap.bind(null,n,a,it,kr,Zs,t,kt,hn,ti,Na,r,2,-0,0),l);break e}Ap(n,a,it,kr,Zs,t,kt,hn,ti,Na,r,0,-0,0)}}break}while(!0);qt(e)}function Ap(e,t,a,n,l,r,p,g,S,M,L,Y,C,N){if(e.timeoutHandle=-1,Y=t.subtreeFlags,(Y&8192||(Y&16785408)===16785408)&&(pl={stylesheets:null,count:0,unsuspend:_g},wp(t),Y=Lg(),Y!==null)){e.cancelPendingCommit=Y($p.bind(null,e,t,r,a,n,l,p,g,S,L,1,C,N)),Ba(e,r,p,!M);return}$p(e,t,r,a,n,l,p,g,S)}function ag(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],r=l.getSnapshot;l=l.value;try{if(!ut(r(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ba(e,t,a,n){t&=~Vs,t&=~hn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var r=31-ct(l),p=1<<r;n[r]=-1,l&=~p}a!==0&&Bu(e,a,t)}function Tr(){return(me&6)===0?(ol(0),!1):!0}function Fs(){if(se!==null){if(ge===0)var e=se.return;else e=se,ta=sn=null,xs(e),Pn=null,Wi=0,e=se;for(;e!==null;)op(e.alternate,e),e=e.return;se=null}}function ii(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,vg(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Fs(),Se=e,se=a=Ft(e.current,null),de=t,ge=0,ht=null,Na=!1,ei=zi(e,t),Qs=!1,ti=kt=Vs=hn=$a=Me=0,it=ll=null,Zs=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-ct(n),r=1<<l;t|=e[l],n&=~r}return ca=t,Jl(),a}function Rp(e,t){ne=null,$.H=hr,t===qi||t===ir?(t=Qd(),ge=3):t===qd?(t=Qd(),ge=4):ge=t===Zf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ht=t,se===null&&(Me=1,yr(e,wt(t,e.current)))}function Mp(){var e=$.H;return $.H=hr,e===null?hr:e}function Dp(){var e=$.A;return $.A=eg,e}function Is(){Me=4,Na||(de&4194048)!==de&&jt.current!==null||(ei=!0),($a&134217727)===0&&(hn&134217727)===0||Se===null||Ba(Se,de,kt,!1)}function ec(e,t,a){var n=me;me|=2;var l=Mp(),r=Dp();(Se!==e||de!==t)&&(kr=null,ii(e,t)),t=!1;var p=Me;e:do try{if(ge!==0&&se!==null){var g=se,S=ht;switch(ge){case 8:Fs(),p=6;break e;case 3:case 2:case 9:case 6:jt.current===null&&(t=!0);var M=ge;if(ge=0,ht=null,li(e,g,S,M),a&&ei){p=0;break e}break;default:M=ge,ge=0,ht=null,li(e,g,S,M)}}ng(),p=Me;break}catch(L){Rp(e,L)}while(!0);return t&&e.shellSuspendCounter++,ta=sn=null,me=n,$.H=l,$.A=r,se===null&&(Se=null,de=0,Jl()),p}function ng(){for(;se!==null;)Cp(se)}function ig(e,t){var a=me;me|=2;var n=Mp(),l=Dp();Se!==e||de!==t?(kr=null,jr=ot()+500,ii(e,t)):ei=zi(e,t);e:do try{if(ge!==0&&se!==null){t=se;var r=ht;t:switch(ge){case 1:ge=0,ht=null,li(e,t,r,1);break;case 2:case 9:if(Gd(r)){ge=0,ht=null,Op(t);break}t=function(){ge!==2&&ge!==9||Se!==e||(ge=7),qt(e)},r.then(t,t);break e;case 3:ge=7;break e;case 4:ge=5;break e;case 7:Gd(r)?(ge=0,ht=null,Op(t)):(ge=0,ht=null,li(e,t,r,7));break;case 5:var p=null;switch(se.tag){case 26:p=se.memoizedState;case 5:case 27:var g=se;if(!p||hh(p)){ge=0,ht=null;var S=g.sibling;if(S!==null)se=S;else{var M=g.return;M!==null?(se=M,Ar(M)):se=null}break t}}ge=0,ht=null,li(e,t,r,5);break;case 6:ge=0,ht=null,li(e,t,r,6);break;case 8:Fs(),Me=6;break e;default:throw Error(c(462))}}lg();break}catch(L){Rp(e,L)}while(!0);return ta=sn=null,$.H=n,$.A=l,me=a,se!==null?0:(Se=null,de=0,Jl(),Me)}function lg(){for(;se!==null&&!Ol();)Cp(se)}function Cp(e){var t=lp(e.alternate,e,ca);e.memoizedProps=e.pendingProps,t===null?Ar(e):se=t}function Op(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=If(a,t,t.pendingProps,t.type,void 0,de);break;case 11:t=If(a,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:xs(t);default:op(a,t),t=se=Od(t,ca),t=lp(a,t,ca)}e.memoizedProps=e.pendingProps,t===null?Ar(e):se=t}function li(e,t,a,n){ta=sn=null,xs(t),Pn=null,Wi=0;var l=t.return;try{if(Km(e,l,t,a,de)){Me=1,yr(e,wt(a,e.current)),se=null;return}}catch(r){if(l!==null)throw se=l,r;Me=1,yr(e,wt(a,e.current)),se=null;return}t.flags&32768?(xe||n===1?e=!0:ei||(de&536870912)!==0?e=!1:(Na=e=!0,(n===2||n===9||n===3||n===6)&&(n=jt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Np(t,e)):Ar(t)}function Ar(e){var t=e;do{if((t.flags&32768)!==0){Np(t,Na);return}e=t.return;var a=Pm(t.alternate,t,ca);if(a!==null){se=a;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);Me===0&&(Me=5)}function Np(e,t){do{var a=Wm(e.alternate,e);if(a!==null){a.flags&=32767,se=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=a}while(e!==null);Me=6,se=null}function $p(e,t,a,n,l,r,p,g,S){e.cancelPendingCommit=null;do Rr();while(Ke!==0);if((me&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(r=t.lanes|t.childLanes,r|=Xo,_x(e,a,r,p,g,S),e===Se&&(se=Se=null,de=0),ai=t,_a=e,ni=a,Js=r,Ps=l,jp=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,cg(jn,function(){return Hp(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=$.T,$.T=null,l=G.p,G.p=2,p=me,me|=4;try{Fm(e,t,a)}finally{me=p,G.p=l,$.T=n}}Ke=1,Up(),_p(),Bp()}}function Up(){if(Ke===1){Ke=0;var e=_a,t=ai,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=$.T,$.T=null;var n=G.p;G.p=2;var l=me;me|=4;try{bp(t,e);var r=fc,p=zd(e.containerInfo),g=r.focusedElem,S=r.selectionRange;if(p!==g&&g&&g.ownerDocument&&Sd(g.ownerDocument.documentElement,g)){if(S!==null&&Lo(g)){var M=S.start,L=S.end;if(L===void 0&&(L=M),"selectionStart"in g)g.selectionStart=M,g.selectionEnd=Math.min(L,g.value.length);else{var Y=g.ownerDocument||document,C=Y&&Y.defaultView||window;if(C.getSelection){var N=C.getSelection(),I=g.textContent.length,P=Math.min(S.start,I),ve=S.end===void 0?P:Math.min(S.end,I);!N.extend&&P>ve&&(p=ve,ve=P,P=p);var k=wd(g,P),j=wd(g,ve);if(k&&j&&(N.rangeCount!==1||N.anchorNode!==k.node||N.anchorOffset!==k.offset||N.focusNode!==j.node||N.focusOffset!==j.offset)){var R=Y.createRange();R.setStart(k.node,k.offset),N.removeAllRanges(),P>ve?(N.addRange(R),N.extend(j.node,j.offset)):(R.setEnd(j.node,j.offset),N.addRange(R))}}}}for(Y=[],N=g;N=N.parentNode;)N.nodeType===1&&Y.push({element:N,left:N.scrollLeft,top:N.scrollTop});for(typeof g.focus=="function"&&g.focus(),g=0;g<Y.length;g++){var H=Y[g];H.element.scrollLeft=H.left,H.element.scrollTop=H.top}}Yr=!!dc,fc=dc=null}finally{me=l,G.p=n,$.T=a}}e.current=t,Ke=2}}function _p(){if(Ke===2){Ke=0;var e=_a,t=ai,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=$.T,$.T=null;var n=G.p;G.p=2;var l=me;me|=4;try{hp(e,t.alternate,t)}finally{me=l,G.p=n,$.T=a}}Ke=3}}function Bp(){if(Ke===4||Ke===3){Ke=0,zn();var e=_a,t=ai,a=ni,n=jp;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ke=5:(Ke=0,ai=_a=null,Lp(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(Ua=null),bo(a),t=t.stateNode,st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(Si,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=$.T,l=G.p,G.p=2,$.T=null;try{for(var r=e.onRecoverableError,p=0;p<n.length;p++){var g=n[p];r(g.value,{componentStack:g.stack})}}finally{$.T=t,G.p=l}}(ni&3)!==0&&Rr(),qt(e),l=e.pendingLanes,(a&4194090)!==0&&(l&42)!==0?e===Ws?rl++:(rl=0,Ws=e):rl=0,ol(0)}}function Lp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Hi(t)))}function Rr(e){return Up(),_p(),Bp(),Hp()}function Hp(){if(Ke!==5)return!1;var e=_a,t=Js;Js=0;var a=bo(ni),n=$.T,l=G.p;try{G.p=32>a?32:a,$.T=null,a=Ps,Ps=null;var r=_a,p=ni;if(Ke=0,ai=_a=null,ni=0,(me&6)!==0)throw Error(c(331));var g=me;if(me|=4,zp(r.current),vp(r,r.current,p,a),me=g,ol(0,!1),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(Si,r)}catch{}return!0}finally{G.p=l,$.T=n,Lp(e,t)}}function Yp(e,t,a){t=wt(a,t),t=Rs(e.stateNode,t,2),e=Ta(e,t,2),e!==null&&(Ei(e,2),qt(e))}function we(e,t,a){if(e.tag===3)Yp(e,e,a);else for(;t!==null;){if(t.tag===3){Yp(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ua===null||!Ua.has(n))){e=wt(a,e),a=Qf(2),n=Ta(t,a,2),n!==null&&(Vf(a,n,t,e),Ei(n,2),qt(n));break}}t=t.return}}function tc(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new tg;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(Qs=!0,l.add(a),e=rg.bind(null,e,t,a),t.then(e,e))}function rg(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Se===e&&(de&a)===a&&(Me===4||Me===3&&(de&62914560)===de&&300>ot()-Ks?(me&2)===0&&ii(e,0):Vs|=a,ti===de&&(ti=0)),qt(e)}function qp(e,t){t===0&&(t=_u()),e=Hn(e,t),e!==null&&(Ei(e,t),qt(e))}function og(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),qp(e,a)}function sg(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(c(314))}n!==null&&n.delete(t),qp(e,a)}function cg(e,t){return Sn(e,t)}var Mr=null,ri=null,ac=!1,Dr=!1,nc=!1,xn=0;function qt(e){e!==ri&&e.next===null&&(ri===null?Mr=ri=e:ri=ri.next=e),Dr=!0,ac||(ac=!0,dg())}function ol(e,t){if(!nc&&Dr){nc=!0;do for(var a=!1,n=Mr;n!==null;){if(e!==0){var l=n.pendingLanes;if(l===0)var r=0;else{var p=n.suspendedLanes,g=n.pingedLanes;r=(1<<31-ct(42|e)+1)-1,r&=l&~(p&~g),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,Vp(n,r))}else r=de,r=_l(n,n===Se?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||zi(n,r)||(a=!0,Vp(n,r));n=n.next}while(a);nc=!1}}function ug(){Gp()}function Gp(){Dr=ac=!1;var e=0;xn!==0&&(yg()&&(e=xn),xn=0);for(var t=ot(),a=null,n=Mr;n!==null;){var l=n.next,r=Xp(n,t);r===0?(n.next=null,a===null?Mr=l:a.next=l,l===null&&(ri=a)):(a=n,(e!==0||(r&3)!==0)&&(Dr=!0)),n=l}ol(e)}function Xp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var p=31-ct(r),g=1<<p,S=l[p];S===-1?((g&a)===0||(g&n)!==0)&&(l[p]=Ux(g,t)):S<=t&&(e.expiredLanes|=g),r&=~g}if(t=Se,a=de,a=_l(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(ge===2||ge===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&bt(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||zi(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&bt(n),bo(a)){case 2:case 8:a=wi;break;case 32:a=jn;break;case 268435456:a=Pa;break;default:a=jn}return n=Qp.bind(null,e),a=Sn(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&bt(n),e.callbackPriority=2,e.callbackNode=null,2}function Qp(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Rr()&&e.callbackNode!==a)return null;var n=de;return n=_l(e,e===Se?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Tp(e,n,t),Xp(e,ot()),e.callbackNode!=null&&e.callbackNode===a?Qp.bind(null,e):null)}function Vp(e,t){if(Rr())return null;Tp(e,t,!0)}function dg(){wg(function(){(me&6)!==0?Sn(Nl,ug):Gp()})}function ic(){return xn===0&&(xn=Uu()),xn}function Zp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ql(""+e)}function Kp(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function fg(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var r=Zp((l[et]||null).action),p=n.submitter;p&&(t=(t=p[et]||null)?Zp(t.formAction):p.getAttribute("formAction"),t!==null&&(r=t,p=null));var g=new Vl("action","action",null,n,l);e.push({event:g,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(xn!==0){var S=p?Kp(l,p):new FormData(l);Es(a,{pending:!0,data:S,method:l.method,action:r},null,S)}}else typeof r=="function"&&(g.preventDefault(),S=p?Kp(l,p):new FormData(l),Es(a,{pending:!0,data:S,method:l.method,action:r},r,S))},currentTarget:l}]})}}for(var lc=0;lc<Go.length;lc++){var rc=Go[lc],pg=rc.toLowerCase(),hg=rc[0].toUpperCase()+rc.slice(1);Dt(pg,"on"+hg)}Dt(kd,"onAnimationEnd"),Dt(Td,"onAnimationIteration"),Dt(Ad,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(Dm,"onTransitionRun"),Dt(Cm,"onTransitionStart"),Dt(Om,"onTransitionCancel"),Dt(Rd,"onTransitionEnd"),Mn("onMouseEnter",["mouseout","mouseover"]),Mn("onMouseLeave",["mouseout","mouseover"]),Mn("onPointerEnter",["pointerout","pointerover"]),Mn("onPointerLeave",["pointerout","pointerover"]),Fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Fa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function Jp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var p=n.length-1;0<=p;p--){var g=n[p],S=g.instance,M=g.currentTarget;if(g=g.listener,S!==r&&l.isPropagationStopped())break e;r=g,l.currentTarget=M;try{r(l)}catch(L){br(L)}l.currentTarget=null,r=S}else for(p=0;p<n.length;p++){if(g=n[p],S=g.instance,M=g.currentTarget,g=g.listener,S!==r&&l.isPropagationStopped())break e;r=g,l.currentTarget=M;try{r(l)}catch(L){br(L)}l.currentTarget=null,r=S}}}}function ce(e,t){var a=t[yo];a===void 0&&(a=t[yo]=new Set);var n=e+"__bubble";a.has(n)||(Pp(t,e,2,!1),a.add(n))}function oc(e,t,a){var n=0;t&&(n|=4),Pp(a,e,n,t)}var Cr="_reactListening"+Math.random().toString(36).slice(2);function sc(e){if(!e[Cr]){e[Cr]=!0,qu.forEach(function(a){a!=="selectionchange"&&(xg.has(a)||oc(a,!1,e),oc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Cr]||(t[Cr]=!0,oc("selectionchange",!1,t))}}function Pp(e,t,a,n){switch(vh(t)){case 2:var l=qg;break;case 8:l=Gg;break;default:l=Sc}a=l.bind(null,t,a,e),l=void 0,!Mo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function cc(e,t,a,n,l){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var p=n.tag;if(p===3||p===4){var g=n.stateNode.containerInfo;if(g===l)break;if(p===4)for(p=n.return;p!==null;){var S=p.tag;if((S===3||S===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;g!==null;){if(p=Tn(g),p===null)return;if(S=p.tag,S===5||S===6||S===26||S===27){n=r=p;continue e}g=g.parentNode}}n=n.return}ad(function(){var M=r,L=Ao(a),Y=[];e:{var C=Md.get(e);if(C!==void 0){var N=Vl,I=e;switch(e){case"keypress":if(Xl(a)===0)break e;case"keydown":case"keyup":N=cm;break;case"focusin":I="focus",N=No;break;case"focusout":I="blur",N=No;break;case"beforeblur":case"afterblur":N=No;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=ld;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=Wx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=fm;break;case kd:case Td:case Ad:N=em;break;case Rd:N=hm;break;case"scroll":case"scrollend":N=Jx;break;case"wheel":N=mm;break;case"copy":case"cut":case"paste":N=am;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=od;break;case"toggle":case"beforetoggle":N=bm}var P=(t&4)!==0,ve=!P&&(e==="scroll"||e==="scrollend"),k=P?C!==null?C+"Capture":null:C;P=[];for(var j=M,R;j!==null;){var H=j;if(R=H.stateNode,H=H.tag,H!==5&&H!==26&&H!==27||R===null||k===null||(H=Ti(j,k),H!=null&&P.push(cl(j,H,R))),ve)break;j=j.return}0<P.length&&(C=new N(C,I,null,a,L),Y.push({event:C,listeners:P}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",C&&a!==To&&(I=a.relatedTarget||a.fromElement)&&(Tn(I)||I[kn]))break e;if((N||C)&&(C=L.window===L?L:(C=L.ownerDocument)?C.defaultView||C.parentWindow:window,N?(I=a.relatedTarget||a.toElement,N=M,I=I?Tn(I):null,I!==null&&(ve=h(I),P=I.tag,I!==ve||P!==5&&P!==27&&P!==6)&&(I=null)):(N=null,I=M),N!==I)){if(P=ld,H="onMouseLeave",k="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(P=od,H="onPointerLeave",k="onPointerEnter",j="pointer"),ve=N==null?C:ki(N),R=I==null?C:ki(I),C=new P(H,j+"leave",N,a,L),C.target=ve,C.relatedTarget=R,H=null,Tn(L)===M&&(P=new P(k,j+"enter",I,a,L),P.target=R,P.relatedTarget=ve,H=P),ve=H,N&&I)t:{for(P=N,k=I,j=0,R=P;R;R=oi(R))j++;for(R=0,H=k;H;H=oi(H))R++;for(;0<j-R;)P=oi(P),j--;for(;0<R-j;)k=oi(k),R--;for(;j--;){if(P===k||k!==null&&P===k.alternate)break t;P=oi(P),k=oi(k)}P=null}else P=null;N!==null&&Wp(Y,C,N,P,!1),I!==null&&ve!==null&&Wp(Y,ve,I,P,!0)}}e:{if(C=M?ki(M):window,N=C.nodeName&&C.nodeName.toLowerCase(),N==="select"||N==="input"&&C.type==="file")var Z=xd;else if(pd(C))if(md)Z=Am;else{Z=km;var oe=jm}else N=C.nodeName,!N||N.toLowerCase()!=="input"||C.type!=="checkbox"&&C.type!=="radio"?M&&ko(M.elementType)&&(Z=xd):Z=Tm;if(Z&&(Z=Z(e,M))){hd(Y,Z,a,L);break e}oe&&oe(e,C,M),e==="focusout"&&M&&C.type==="number"&&M.memoizedProps.value!=null&&jo(C,"number",C.value)}switch(oe=M?ki(M):window,e){case"focusin":(pd(oe)||oe.contentEditable==="true")&&(_n=oe,Ho=M,$i=null);break;case"focusout":$i=Ho=_n=null;break;case"mousedown":Yo=!0;break;case"contextmenu":case"mouseup":case"dragend":Yo=!1,Ed(Y,a,L);break;case"selectionchange":if(Mm)break;case"keydown":case"keyup":Ed(Y,a,L)}var J;if(Uo)e:{switch(e){case"compositionstart":var W="onCompositionStart";break e;case"compositionend":W="onCompositionEnd";break e;case"compositionupdate":W="onCompositionUpdate";break e}W=void 0}else Un?dd(e,a)&&(W="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(W="onCompositionStart");W&&(sd&&a.locale!=="ko"&&(Un||W!=="onCompositionStart"?W==="onCompositionEnd"&&Un&&(J=nd()):(za=L,Do="value"in za?za.value:za.textContent,Un=!0)),oe=Or(M,W),0<oe.length&&(W=new rd(W,e,null,a,L),Y.push({event:W,listeners:oe}),J?W.data=J:(J=fd(a),J!==null&&(W.data=J)))),(J=vm?wm(e,a):Sm(e,a))&&(W=Or(M,"onBeforeInput"),0<W.length&&(oe=new rd("onBeforeInput","beforeinput",null,a,L),Y.push({event:oe,listeners:W}),oe.data=J)),fg(Y,e,M,a,L)}Jp(Y,t)})}function cl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Or(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=Ti(e,a),l!=null&&n.unshift(cl(e,l,r)),l=Ti(e,t),l!=null&&n.push(cl(e,l,r))),e.tag===3)return n;e=e.return}return[]}function oi(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Wp(e,t,a,n,l){for(var r=t._reactName,p=[];a!==null&&a!==n;){var g=a,S=g.alternate,M=g.stateNode;if(g=g.tag,S!==null&&S===n)break;g!==5&&g!==26&&g!==27||M===null||(S=M,l?(M=Ti(a,r),M!=null&&p.unshift(cl(a,M,S))):l||(M=Ti(a,r),M!=null&&p.push(cl(a,M,S)))),a=a.return}p.length!==0&&e.push({event:t,listeners:p})}var mg=/\r\n?/g,gg=/\u0000|\uFFFD/g;function Fp(e){return(typeof e=="string"?e:""+e).replace(mg,`
`).replace(gg,"")}function Ip(e,t){return t=Fp(t),Fp(e)===t}function Nr(){}function ye(e,t,a,n,l,r){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||On(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&On(e,""+n);break;case"className":Ll(e,"class",n);break;case"tabIndex":Ll(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Ll(e,a,n);break;case"style":ed(e,n,r);break;case"data":if(t!=="object"){Ll(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=ql(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&ye(e,t,"name",l.name,l,null),ye(e,t,"formEncType",l.formEncType,l,null),ye(e,t,"formMethod",l.formMethod,l,null),ye(e,t,"formTarget",l.formTarget,l,null)):(ye(e,t,"encType",l.encType,l,null),ye(e,t,"method",l.method,l,null),ye(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=ql(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Nr);break;case"onScroll":n!=null&&ce("scroll",e);break;case"onScrollEnd":n!=null&&ce("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=ql(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":ce("beforetoggle",e),ce("toggle",e),Bl(e,"popover",n);break;case"xlinkActuate":Pt(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Pt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Pt(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Pt(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Pt(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Pt(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Pt(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Pt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Pt(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Bl(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Zx.get(a)||a,Bl(e,a,n))}}function uc(e,t,a,n,l,r){switch(a){case"style":ed(e,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof n=="string"?On(e,n):(typeof n=="number"||typeof n=="bigint")&&On(e,""+n);break;case"onScroll":n!=null&&ce("scroll",e);break;case"onScrollEnd":n!=null&&ce("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Nr);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Gu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),t=a.slice(2,l?a.length-7:void 0),r=e[et]||null,r=r!=null?r[a]:null,typeof r=="function"&&e.removeEventListener(t,r,l),typeof n=="function")){typeof r!="function"&&r!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,l);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):Bl(e,a,n)}}}function Je(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ce("error",e),ce("load",e);var n=!1,l=!1,r;for(r in a)if(a.hasOwnProperty(r)){var p=a[r];if(p!=null)switch(r){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ye(e,t,r,p,a,null)}}l&&ye(e,t,"srcSet",a.srcSet,a,null),n&&ye(e,t,"src",a.src,a,null);return;case"input":ce("invalid",e);var g=r=p=l=null,S=null,M=null;for(n in a)if(a.hasOwnProperty(n)){var L=a[n];if(L!=null)switch(n){case"name":l=L;break;case"type":p=L;break;case"checked":S=L;break;case"defaultChecked":M=L;break;case"value":r=L;break;case"defaultValue":g=L;break;case"children":case"dangerouslySetInnerHTML":if(L!=null)throw Error(c(137,t));break;default:ye(e,t,n,L,a,null)}}Pu(e,r,g,S,M,p,l,!1),Hl(e);return;case"select":ce("invalid",e),n=p=r=null;for(l in a)if(a.hasOwnProperty(l)&&(g=a[l],g!=null))switch(l){case"value":r=g;break;case"defaultValue":p=g;break;case"multiple":n=g;default:ye(e,t,l,g,a,null)}t=r,a=p,e.multiple=!!n,t!=null?Cn(e,!!n,t,!1):a!=null&&Cn(e,!!n,a,!0);return;case"textarea":ce("invalid",e),r=l=n=null;for(p in a)if(a.hasOwnProperty(p)&&(g=a[p],g!=null))switch(p){case"value":n=g;break;case"defaultValue":l=g;break;case"children":r=g;break;case"dangerouslySetInnerHTML":if(g!=null)throw Error(c(91));break;default:ye(e,t,p,g,a,null)}Fu(e,n,l,r),Hl(e);return;case"option":for(S in a)if(a.hasOwnProperty(S)&&(n=a[S],n!=null))switch(S){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ye(e,t,S,n,a,null)}return;case"dialog":ce("beforetoggle",e),ce("toggle",e),ce("cancel",e),ce("close",e);break;case"iframe":case"object":ce("load",e);break;case"video":case"audio":for(n=0;n<sl.length;n++)ce(sl[n],e);break;case"image":ce("error",e),ce("load",e);break;case"details":ce("toggle",e);break;case"embed":case"source":case"link":ce("error",e),ce("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(M in a)if(a.hasOwnProperty(M)&&(n=a[M],n!=null))switch(M){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ye(e,t,M,n,a,null)}return;default:if(ko(t)){for(L in a)a.hasOwnProperty(L)&&(n=a[L],n!==void 0&&uc(e,t,L,n,a,void 0));return}}for(g in a)a.hasOwnProperty(g)&&(n=a[g],n!=null&&ye(e,t,g,n,a,null))}function bg(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,p=null,g=null,S=null,M=null,L=null;for(N in a){var Y=a[N];if(a.hasOwnProperty(N)&&Y!=null)switch(N){case"checked":break;case"value":break;case"defaultValue":S=Y;default:n.hasOwnProperty(N)||ye(e,t,N,null,n,Y)}}for(var C in n){var N=n[C];if(Y=a[C],n.hasOwnProperty(C)&&(N!=null||Y!=null))switch(C){case"type":r=N;break;case"name":l=N;break;case"checked":M=N;break;case"defaultChecked":L=N;break;case"value":p=N;break;case"defaultValue":g=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(c(137,t));break;default:N!==Y&&ye(e,t,C,N,n,Y)}}Eo(e,p,g,S,M,L,r,l);return;case"select":N=p=g=C=null;for(r in a)if(S=a[r],a.hasOwnProperty(r)&&S!=null)switch(r){case"value":break;case"multiple":N=S;default:n.hasOwnProperty(r)||ye(e,t,r,null,n,S)}for(l in n)if(r=n[l],S=a[l],n.hasOwnProperty(l)&&(r!=null||S!=null))switch(l){case"value":C=r;break;case"defaultValue":g=r;break;case"multiple":p=r;default:r!==S&&ye(e,t,l,r,n,S)}t=g,a=p,n=N,C!=null?Cn(e,!!a,C,!1):!!n!=!!a&&(t!=null?Cn(e,!!a,t,!0):Cn(e,!!a,a?[]:"",!1));return;case"textarea":N=C=null;for(g in a)if(l=a[g],a.hasOwnProperty(g)&&l!=null&&!n.hasOwnProperty(g))switch(g){case"value":break;case"children":break;default:ye(e,t,g,null,n,l)}for(p in n)if(l=n[p],r=a[p],n.hasOwnProperty(p)&&(l!=null||r!=null))switch(p){case"value":C=l;break;case"defaultValue":N=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(c(91));break;default:l!==r&&ye(e,t,p,l,n,r)}Wu(e,C,N);return;case"option":for(var I in a)if(C=a[I],a.hasOwnProperty(I)&&C!=null&&!n.hasOwnProperty(I))switch(I){case"selected":e.selected=!1;break;default:ye(e,t,I,null,n,C)}for(S in n)if(C=n[S],N=a[S],n.hasOwnProperty(S)&&C!==N&&(C!=null||N!=null))switch(S){case"selected":e.selected=C&&typeof C!="function"&&typeof C!="symbol";break;default:ye(e,t,S,C,n,N)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var P in a)C=a[P],a.hasOwnProperty(P)&&C!=null&&!n.hasOwnProperty(P)&&ye(e,t,P,null,n,C);for(M in n)if(C=n[M],N=a[M],n.hasOwnProperty(M)&&C!==N&&(C!=null||N!=null))switch(M){case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(c(137,t));break;default:ye(e,t,M,C,n,N)}return;default:if(ko(t)){for(var ve in a)C=a[ve],a.hasOwnProperty(ve)&&C!==void 0&&!n.hasOwnProperty(ve)&&uc(e,t,ve,void 0,n,C);for(L in n)C=n[L],N=a[L],!n.hasOwnProperty(L)||C===N||C===void 0&&N===void 0||uc(e,t,L,C,n,N);return}}for(var k in a)C=a[k],a.hasOwnProperty(k)&&C!=null&&!n.hasOwnProperty(k)&&ye(e,t,k,null,n,C);for(Y in n)C=n[Y],N=a[Y],!n.hasOwnProperty(Y)||C===N||C==null&&N==null||ye(e,t,Y,C,n,N)}var dc=null,fc=null;function $r(e){return e.nodeType===9?e:e.ownerDocument}function eh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function th(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function pc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hc=null;function yg(){var e=window.event;return e&&e.type==="popstate"?e===hc?!1:(hc=e,!0):(hc=null,!1)}var ah=typeof setTimeout=="function"?setTimeout:void 0,vg=typeof clearTimeout=="function"?clearTimeout:void 0,nh=typeof Promise=="function"?Promise:void 0,wg=typeof queueMicrotask=="function"?queueMicrotask:typeof nh<"u"?function(e){return nh.resolve(null).then(e).catch(Sg)}:ah;function Sg(e){setTimeout(function(){throw e})}function La(e){return e==="head"}function ih(e,t){var a=t,n=0,l=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(0<n&&8>n){a=n;var p=e.ownerDocument;if(a&1&&ul(p.documentElement),a&2&&ul(p.body),a&4)for(a=p.head,ul(a),p=a.firstChild;p;){var g=p.nextSibling,S=p.nodeName;p[ji]||S==="SCRIPT"||S==="STYLE"||S==="LINK"&&p.rel.toLowerCase()==="stylesheet"||a.removeChild(p),p=g}}if(l===0){e.removeChild(r),bl(t);return}l--}else a==="$"||a==="$?"||a==="$!"?l++:n=a.charCodeAt(0)-48;else n=0;a=r}while(a);bl(t)}function xc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":xc(a),vo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function zg(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[ji])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function Eg(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ot(e.nextSibling),e===null))return null;return e}function mc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function jg(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var gc=null;function lh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function rh(e,t,a){switch(t=$r(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function ul(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);vo(e)}var Tt=new Map,oh=new Set;function Ur(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ua=G.d;G.d={f:kg,r:Tg,D:Ag,C:Rg,L:Mg,m:Dg,X:Og,S:Cg,M:Ng};function kg(){var e=ua.f(),t=Tr();return e||t}function Tg(e){var t=An(e);t!==null&&t.tag===5&&t.type==="form"?Tf(t):ua.r(e)}var si=typeof document>"u"?null:document;function sh(e,t,a){var n=si;if(n&&typeof t=="string"&&t){var l=vt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),oh.has(l)||(oh.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),Je(t,"link",e),Ge(t),n.head.appendChild(t)))}}function Ag(e){ua.D(e),sh("dns-prefetch",e,null)}function Rg(e,t){ua.C(e,t),sh("preconnect",e,t)}function Mg(e,t,a){ua.L(e,t,a);var n=si;if(n&&e&&t){var l='link[rel="preload"][as="'+vt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+vt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+vt(a.imageSizes)+'"]')):l+='[href="'+vt(e)+'"]';var r=l;switch(t){case"style":r=ci(e);break;case"script":r=ui(e)}Tt.has(r)||(e=b({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Tt.set(r,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(dl(r))||t==="script"&&n.querySelector(fl(r))||(t=n.createElement("link"),Je(t,"link",e),Ge(t),n.head.appendChild(t)))}}function Dg(e,t){ua.m(e,t);var a=si;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+vt(n)+'"][href="'+vt(e)+'"]',r=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=ui(e)}if(!Tt.has(r)&&(e=b({rel:"modulepreload",href:e},t),Tt.set(r,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(r)))return}n=a.createElement("link"),Je(n,"link",e),Ge(n),a.head.appendChild(n)}}}function Cg(e,t,a){ua.S(e,t,a);var n=si;if(n&&e){var l=Rn(n).hoistableStyles,r=ci(e);t=t||"default";var p=l.get(r);if(!p){var g={loading:0,preload:null};if(p=n.querySelector(dl(r)))g.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Tt.get(r))&&bc(e,a);var S=p=n.createElement("link");Ge(S),Je(S,"link",e),S._p=new Promise(function(M,L){S.onload=M,S.onerror=L}),S.addEventListener("load",function(){g.loading|=1}),S.addEventListener("error",function(){g.loading|=2}),g.loading|=4,_r(p,t,n)}p={type:"stylesheet",instance:p,count:1,state:g},l.set(r,p)}}}function Og(e,t){ua.X(e,t);var a=si;if(a&&e){var n=Rn(a).hoistableScripts,l=ui(e),r=n.get(l);r||(r=a.querySelector(fl(l)),r||(e=b({src:e,async:!0},t),(t=Tt.get(l))&&yc(e,t),r=a.createElement("script"),Ge(r),Je(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(l,r))}}function Ng(e,t){ua.M(e,t);var a=si;if(a&&e){var n=Rn(a).hoistableScripts,l=ui(e),r=n.get(l);r||(r=a.querySelector(fl(l)),r||(e=b({src:e,async:!0,type:"module"},t),(t=Tt.get(l))&&yc(e,t),r=a.createElement("script"),Ge(r),Je(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(l,r))}}function ch(e,t,a,n){var l=(l=Ut.current)?Ur(l):null;if(!l)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=ci(a.href),a=Rn(l).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ci(a.href);var r=Rn(l).hoistableStyles,p=r.get(e);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,p),(r=l.querySelector(dl(e)))&&!r._p&&(p.instance=r,p.state.loading=5),Tt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Tt.set(e,a),r||$g(l,e,a,p.state))),t&&n===null)throw Error(c(528,""));return p}if(t&&n!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=ui(a),a=Rn(l).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function ci(e){return'href="'+vt(e)+'"'}function dl(e){return'link[rel="stylesheet"]['+e+"]"}function uh(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function $g(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Je(t,"link",a),Ge(t),e.head.appendChild(t))}function ui(e){return'[src="'+vt(e)+'"]'}function fl(e){return"script[async]"+e}function dh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+vt(a.href)+'"]');if(n)return t.instance=n,Ge(n),n;var l=b({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Ge(n),Je(n,"style",l),_r(n,a.precedence,e),t.instance=n;case"stylesheet":l=ci(a.href);var r=e.querySelector(dl(l));if(r)return t.state.loading|=4,t.instance=r,Ge(r),r;n=uh(a),(l=Tt.get(l))&&bc(n,l),r=(e.ownerDocument||e).createElement("link"),Ge(r);var p=r;return p._p=new Promise(function(g,S){p.onload=g,p.onerror=S}),Je(r,"link",n),t.state.loading|=4,_r(r,a.precedence,e),t.instance=r;case"script":return r=ui(a.src),(l=e.querySelector(fl(r)))?(t.instance=l,Ge(l),l):(n=a,(l=Tt.get(r))&&(n=b({},a),yc(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),Ge(l),Je(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,_r(n,a.precedence,e));return t.instance}function _r(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,r=l,p=0;p<n.length;p++){var g=n[p];if(g.dataset.precedence===t)r=g;else if(r!==l)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function bc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function yc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Br=null;function fh(e,t,a){if(Br===null){var n=new Map,l=Br=new Map;l.set(a,n)}else l=Br,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var r=a[l];if(!(r[ji]||r[Pe]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var p=r.getAttribute(t)||"";p=e+p;var g=n.get(p);g?g.push(r):n.set(p,[r])}}return n}function ph(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Ug(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function hh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var pl=null;function _g(){}function Bg(e,t,a){if(pl===null)throw Error(c(475));var n=pl;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=ci(a.href),r=e.querySelector(dl(l));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Lr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,Ge(r);return}r=e.ownerDocument||e,a=uh(a),(l=Tt.get(l))&&bc(a,l),r=r.createElement("link"),Ge(r);var p=r;p._p=new Promise(function(g,S){p.onload=g,p.onerror=S}),Je(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=Lr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}function Lg(){if(pl===null)throw Error(c(475));var e=pl;return e.stylesheets&&e.count===0&&vc(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&vc(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function Lr(){if(this.count--,this.count===0){if(this.stylesheets)vc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Hr=null;function vc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hr=new Map,t.forEach(Hg,e),Hr=null,Lr.call(e))}function Hg(e,t){if(!(t.state.loading&4)){var a=Hr.get(e);if(a)var n=a.get(null);else{a=new Map,Hr.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var p=l[r];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),n=p)}n&&a.set(null,n)}l=t.instance,p=l.getAttribute("data-precedence"),r=a.get(p)||n,r===n&&a.set(null,l),a.set(p,l),this.count++,n=Lr.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),r?r.parentNode.insertBefore(l,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var hl={$$typeof:B,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function Yg(e,t,a,n,l,r,p,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mo(0),this.hiddenUpdates=mo(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.incompleteTransitions=new Map}function xh(e,t,a,n,l,r,p,g,S,M,L,Y){return e=new Yg(e,t,a,p,g,S,M,Y),t=1,r===!0&&(t|=24),r=dt(3,null,null,t),e.current=r,r.stateNode=e,t=ts(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},ls(r),e}function mh(e){return e?(e=Yn,e):Yn}function gh(e,t,a,n,l,r){l=mh(l),n.context===null?n.context=l:n.pendingContext=l,n=ka(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=Ta(e,n,t),a!==null&&(mt(a,e,t),Xi(a,e,t))}function bh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function wc(e,t){bh(e,t),(e=e.alternate)&&bh(e,t)}function yh(e){if(e.tag===13){var t=Hn(e,67108864);t!==null&&mt(t,e,67108864),wc(e,67108864)}}var Yr=!0;function qg(e,t,a,n){var l=$.T;$.T=null;var r=G.p;try{G.p=2,Sc(e,t,a,n)}finally{G.p=r,$.T=l}}function Gg(e,t,a,n){var l=$.T;$.T=null;var r=G.p;try{G.p=8,Sc(e,t,a,n)}finally{G.p=r,$.T=l}}function Sc(e,t,a,n){if(Yr){var l=zc(n);if(l===null)cc(e,t,n,qr,a),wh(e,n);else if(Qg(l,e,t,a,n))n.stopPropagation();else if(wh(e,n),t&4&&-1<Xg.indexOf(e)){for(;l!==null;){var r=An(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var p=Wa(r.pendingLanes);if(p!==0){var g=r;for(g.pendingLanes|=2,g.entangledLanes|=2;p;){var S=1<<31-ct(p);g.entanglements[1]|=S,p&=~S}qt(r),(me&6)===0&&(jr=ot()+500,ol(0))}}break;case 13:g=Hn(r,2),g!==null&&mt(g,r,2),Tr(),wc(r,2)}if(r=zc(n),r===null&&cc(e,t,n,qr,a),r===l)break;l=r}l!==null&&n.stopPropagation()}else cc(e,t,n,null,a)}}function zc(e){return e=Ao(e),Ec(e)}var qr=null;function Ec(e){if(qr=null,e=Tn(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=m(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return qr=e,null}function vh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(En()){case Nl:return 2;case wi:return 8;case jn:case qe:return 32;case Pa:return 268435456;default:return 32}default:return 32}}var jc=!1,Ha=null,Ya=null,qa=null,xl=new Map,ml=new Map,Ga=[],Xg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function wh(e,t){switch(e){case"focusin":case"focusout":Ha=null;break;case"dragenter":case"dragleave":Ya=null;break;case"mouseover":case"mouseout":qa=null;break;case"pointerover":case"pointerout":xl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ml.delete(t.pointerId)}}function gl(e,t,a,n,l,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[l]},t!==null&&(t=An(t),t!==null&&yh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Qg(e,t,a,n,l){switch(t){case"focusin":return Ha=gl(Ha,e,t,a,n,l),!0;case"dragenter":return Ya=gl(Ya,e,t,a,n,l),!0;case"mouseover":return qa=gl(qa,e,t,a,n,l),!0;case"pointerover":var r=l.pointerId;return xl.set(r,gl(xl.get(r)||null,e,t,a,n,l)),!0;case"gotpointercapture":return r=l.pointerId,ml.set(r,gl(ml.get(r)||null,e,t,a,n,l)),!0}return!1}function Sh(e){var t=Tn(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=m(a),t!==null){e.blockedOn=t,Bx(e.priority,function(){if(a.tag===13){var n=xt();n=go(n);var l=Hn(a,n);l!==null&&mt(l,a,n),wc(a,n)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=zc(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);To=n,a.target.dispatchEvent(n),To=null}else return t=An(a),t!==null&&yh(t),e.blockedOn=a,!1;t.shift()}return!0}function zh(e,t,a){Gr(e)&&a.delete(t)}function Vg(){jc=!1,Ha!==null&&Gr(Ha)&&(Ha=null),Ya!==null&&Gr(Ya)&&(Ya=null),qa!==null&&Gr(qa)&&(qa=null),xl.forEach(zh),ml.forEach(zh)}function Xr(e,t){e.blockedOn===t&&(e.blockedOn=null,jc||(jc=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Vg)))}var Qr=null;function Eh(e){Qr!==e&&(Qr=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Qr===e&&(Qr=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(Ec(n||a)===null)continue;break}var r=An(a);r!==null&&(e.splice(t,3),t-=3,Es(r,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function bl(e){function t(S){return Xr(S,e)}Ha!==null&&Xr(Ha,e),Ya!==null&&Xr(Ya,e),qa!==null&&Xr(qa,e),xl.forEach(t),ml.forEach(t);for(var a=0;a<Ga.length;a++){var n=Ga[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Ga.length&&(a=Ga[0],a.blockedOn===null);)Sh(a),a.blockedOn===null&&Ga.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],r=a[n+1],p=l[et]||null;if(typeof r=="function")p||Eh(a);else if(p){var g=null;if(r&&r.hasAttribute("formAction")){if(l=r,p=r[et]||null)g=p.formAction;else if(Ec(l)!==null)continue}else g=p.action;typeof g=="function"?a[n+1]=g:(a.splice(n,3),n-=3),Eh(a)}}}function kc(e){this._internalRoot=e}Vr.prototype.render=kc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,n=xt();gh(a,n,e,t,null,null)},Vr.prototype.unmount=kc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;gh(e.current,2,null,e,null,null),Tr(),t[kn]=null}};function Vr(e){this._internalRoot=e}Vr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Hu();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ga.length&&t!==0&&t<Ga[a].priority;a++);Ga.splice(a,0,e),a===0&&Sh(e)}};var jh=o.version;if(jh!=="19.1.1")throw Error(c(527,jh,"19.1.1"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=y(t),e=e!==null?x(e):null,e=e===null?null:e.stateNode,e};var Zg={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zr.isDisabled&&Zr.supportsFiber)try{Si=Zr.inject(Zg),st=Zr}catch{}}return wl.createRoot=function(e,t){if(!f(e))throw Error(c(299));var a=!1,n="",l=Yf,r=qf,p=Gf,g=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(p=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(g=t.unstable_transitionCallbacks)),t=xh(e,1,!1,null,null,a,n,l,r,p,g,null),e[kn]=t.current,sc(e),new kc(t)},wl.hydrateRoot=function(e,t,a){if(!f(e))throw Error(c(299));var n=!1,l="",r=Yf,p=qf,g=Gf,S=null,M=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(g=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(S=a.unstable_transitionCallbacks),a.formState!==void 0&&(M=a.formState)),t=xh(e,1,!0,t,a??null,n,l,r,p,g,S,M),t.context=mh(null),a=t.current,n=xt(),n=go(n),l=ka(n),l.callback=null,Ta(a,l,n),a=n,t.current.lanes=a,Ei(t,a),qt(t),e[kn]=t.current,sc(e),new Vr(t)},wl.version="19.1.1",wl}var Oh;function bb(){if(Oh)return Rc.exports;Oh=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch{}}return i(),Rc.exports=gb(),Rc.exports}var yb=bb();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Nh="popstate";function vb(i={}){function o(c,f){let{pathname:h,search:m,hash:v}=c.location;return Zc("",{pathname:h,search:m,hash:v},f.state&&f.state.usr||null,f.state&&f.state.key||"default")}function s(c,f){return typeof f=="string"?f:Tl(f)}return Sb(o,s,null,i)}function ke(i,o){if(i===!1||i===null||typeof i>"u")throw new Error(o)}function Nt(i,o){if(!i)try{throw new Error(o)}catch{}}function wb(){return Math.random().toString(36).substring(2,10)}function $h(i,o){return{usr:i.state,key:i.key,idx:o}}function Zc(i,o,s=null,c){return{pathname:typeof i=="string"?i:i.pathname,search:"",hash:"",...typeof o=="string"?mi(o):o,state:s,key:o&&o.key||c||wb()}}function Tl({pathname:i="/",search:o="",hash:s=""}){return o&&o!=="?"&&(i+=o.charAt(0)==="?"?o:"?"+o),s&&s!=="#"&&(i+=s.charAt(0)==="#"?s:"#"+s),i}function mi(i){let o={};if(i){let s=i.indexOf("#");s>=0&&(o.hash=i.substring(s),i=i.substring(0,s));let c=i.indexOf("?");c>=0&&(o.search=i.substring(c),i=i.substring(0,c)),i&&(o.pathname=i)}return o}function Sb(i,o,s,c={}){let{window:f=document.defaultView,v5Compat:h=!1}=c,m=f.history,v="POP",y=null,x=b();x==null&&(x=0,m.replaceState({...m.state,idx:x},""));function b(){return(m.state||{idx:null}).idx}function E(){v="POP";let D=b(),_=D==null?null:D-x;x=D,y&&y({action:v,location:U.location,delta:_})}function z(D,_){v="PUSH";let O=Zc(U.location,D,_);x=b()+1;let B=$h(O,x),X=U.createHref(O);try{m.pushState(B,"",X)}catch(Q){if(Q instanceof DOMException&&Q.name==="DataCloneError")throw Q;f.location.assign(X)}h&&y&&y({action:v,location:U.location,delta:1})}function T(D,_){v="REPLACE";let O=Zc(U.location,D,_);x=b();let B=$h(O,x),X=U.createHref(O);m.replaceState(B,"",X),h&&y&&y({action:v,location:U.location,delta:0})}function A(D){return zb(D)}let U={get action(){return v},get location(){return i(f,m)},listen(D){if(y)throw new Error("A history only accepts one active listener");return f.addEventListener(Nh,E),y=D,()=>{f.removeEventListener(Nh,E),y=null}},createHref(D){return o(f,D)},createURL:A,encodeLocation(D){let _=A(D);return{pathname:_.pathname,search:_.search,hash:_.hash}},push:z,replace:T,go(D){return m.go(D)}};return U}function zb(i,o=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),ke(s,"No window.location.(origin|href) available to create URL");let c=typeof i=="string"?i:Tl(i);return c=c.replace(/ $/,"%20"),!o&&c.startsWith("//")&&(c=s+c),new URL(c,s)}function g0(i,o,s="/"){return Eb(i,o,s,!1)}function Eb(i,o,s,c){let f=typeof o=="string"?mi(o):o,h=ga(f.pathname||"/",s);if(h==null)return null;let m=b0(i);jb(m);let v=null;for(let y=0;v==null&&y<m.length;++y){let x=Ub(h);v=Nb(m[y],x,c)}return v}function b0(i,o=[],s=[],c="",f=!1){let h=(m,v,y=f,x)=>{let b={relativePath:x===void 0?m.path||"":x,caseSensitive:m.caseSensitive===!0,childrenIndex:v,route:m};if(b.relativePath.startsWith("/")){if(!b.relativePath.startsWith(c)&&y)return;ke(b.relativePath.startsWith(c),`Absolute route path "${b.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),b.relativePath=b.relativePath.slice(c.length)}let E=ha([c,b.relativePath]),z=s.concat(b);m.children&&m.children.length>0&&(ke(m.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${E}".`),b0(m.children,o,z,E,y)),!(m.path==null&&!m.index)&&o.push({path:E,score:Cb(E,m.index),routesMeta:z})};return i.forEach((m,v)=>{if(m.path===""||!m.path?.includes("?"))h(m,v);else for(let y of y0(m.path))h(m,v,!0,y)}),o}function y0(i){let o=i.split("/");if(o.length===0)return[];let[s,...c]=o,f=s.endsWith("?"),h=s.replace(/\?$/,"");if(c.length===0)return f?[h,""]:[h];let m=y0(c.join("/")),v=[];return v.push(...m.map(y=>y===""?h:[h,y].join("/"))),f&&v.push(...m),v.map(y=>i.startsWith("/")&&y===""?"/":y)}function jb(i){i.sort((o,s)=>o.score!==s.score?s.score-o.score:Ob(o.routesMeta.map(c=>c.childrenIndex),s.routesMeta.map(c=>c.childrenIndex)))}var kb=/^:[\w-]+$/,Tb=3,Ab=2,Rb=1,Mb=10,Db=-2,Uh=i=>i==="*";function Cb(i,o){let s=i.split("/"),c=s.length;return s.some(Uh)&&(c+=Db),o&&(c+=Ab),s.filter(f=>!Uh(f)).reduce((f,h)=>f+(kb.test(h)?Tb:h===""?Rb:Mb),c)}function Ob(i,o){return i.length===o.length&&i.slice(0,-1).every((c,f)=>c===o[f])?i[i.length-1]-o[o.length-1]:0}function Nb(i,o,s=!1){let{routesMeta:c}=i,f={},h="/",m=[];for(let v=0;v<c.length;++v){let y=c[v],x=v===c.length-1,b=h==="/"?o:o.slice(h.length)||"/",E=no({path:y.relativePath,caseSensitive:y.caseSensitive,end:x},b),z=y.route;if(!E&&x&&s&&!c[c.length-1].route.index&&(E=no({path:y.relativePath,caseSensitive:y.caseSensitive,end:!1},b)),!E)return null;Object.assign(f,E.params),m.push({params:f,pathname:ha([h,E.pathname]),pathnameBase:Hb(ha([h,E.pathnameBase])),route:z}),E.pathnameBase!=="/"&&(h=ha([h,E.pathnameBase]))}return m}function no(i,o){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let[s,c]=$b(i.path,i.caseSensitive,i.end),f=o.match(s);if(!f)return null;let h=f[0],m=h.replace(/(.)\/+$/,"$1"),v=f.slice(1);return{params:c.reduce((x,{paramName:b,isOptional:E},z)=>{if(b==="*"){let A=v[z]||"";m=h.slice(0,h.length-A.length).replace(/(.)\/+$/,"$1")}const T=v[z];return E&&!T?x[b]=void 0:x[b]=(T||"").replace(/%2F/g,"/"),x},{}),pathname:h,pathnameBase:m,pattern:i}}function $b(i,o=!1,s=!0){Nt(i==="*"||!i.endsWith("*")||i.endsWith("/*"),`Route path "${i}" will be treated as if it were "${i.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/,"/*")}".`);let c=[],f="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(m,v,y)=>(c.push({paramName:v,isOptional:y!=null}),y?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return i.endsWith("*")?(c.push({paramName:"*"}),f+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?f+="\\/*$":i!==""&&i!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,o?void 0:"i"),c]}function Ub(i){try{return i.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return Nt(!1,`The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),i}}function ga(i,o){if(o==="/")return i;if(!i.toLowerCase().startsWith(o.toLowerCase()))return null;let s=o.endsWith("/")?o.length-1:o.length,c=i.charAt(s);return c&&c!=="/"?null:i.slice(s)||"/"}function _b(i,o="/"){let{pathname:s,search:c="",hash:f=""}=typeof i=="string"?mi(i):i;return{pathname:s?s.startsWith("/")?s:Bb(s,o):o,search:Yb(c),hash:qb(f)}}function Bb(i,o){let s=o.replace(/\/+$/,"").split("/");return i.split("/").forEach(f=>{f===".."?s.length>1&&s.pop():f!=="."&&s.push(f)}),s.length>1?s.join("/"):"/"}function Cc(i,o,s,c){return`Cannot include a '${i}' character in a manually specified \`to.${o}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Lb(i){return i.filter((o,s)=>s===0||o.route.path&&o.route.path.length>0)}function uu(i){let o=Lb(i);return o.map((s,c)=>c===o.length-1?s.pathname:s.pathnameBase)}function du(i,o,s,c=!1){let f;typeof i=="string"?f=mi(i):(f={...i},ke(!f.pathname||!f.pathname.includes("?"),Cc("?","pathname","search",f)),ke(!f.pathname||!f.pathname.includes("#"),Cc("#","pathname","hash",f)),ke(!f.search||!f.search.includes("#"),Cc("#","search","hash",f)));let h=i===""||f.pathname==="",m=h?"/":f.pathname,v;if(m==null)v=s;else{let E=o.length-1;if(!c&&m.startsWith("..")){let z=m.split("/");for(;z[0]==="..";)z.shift(),E-=1;f.pathname=z.join("/")}v=E>=0?o[E]:"/"}let y=_b(f,v),x=m&&m!=="/"&&m.endsWith("/"),b=(h||m===".")&&s.endsWith("/");return!y.pathname.endsWith("/")&&(x||b)&&(y.pathname+="/"),y}var ha=i=>i.join("/").replace(/\/\/+/g,"/"),Hb=i=>i.replace(/\/+$/,"").replace(/^\/*/,"/"),Yb=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,qb=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i;function Gb(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}var v0=["POST","PUT","PATCH","DELETE"];new Set(v0);var Xb=["GET",...v0];new Set(Xb);var gi=w.createContext(null);gi.displayName="DataRouter";var fo=w.createContext(null);fo.displayName="DataRouterState";w.createContext(!1);var w0=w.createContext({isTransitioning:!1});w0.displayName="ViewTransition";var Qb=w.createContext(new Map);Qb.displayName="Fetchers";var Vb=w.createContext(null);Vb.displayName="Await";var $t=w.createContext(null);$t.displayName="Navigation";var Ml=w.createContext(null);Ml.displayName="Location";var Jt=w.createContext({outlet:null,matches:[],isDataRoute:!1});Jt.displayName="Route";var fu=w.createContext(null);fu.displayName="RouteError";function Zb(i,{relative:o}={}){ke(bi(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:c}=w.useContext($t),{hash:f,pathname:h,search:m}=Dl(i,{relative:o}),v=h;return s!=="/"&&(v=h==="/"?s:ha([s,h])),c.createHref({pathname:v,search:m,hash:f})}function bi(){return w.useContext(Ml)!=null}function Za(){return ke(bi(),"useLocation() may be used only in the context of a <Router> component."),w.useContext(Ml).location}var S0="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function z0(i){w.useContext($t).static||w.useLayoutEffect(i)}function E0(){let{isDataRoute:i}=w.useContext(Jt);return i?r1():Kb()}function Kb(){ke(bi(),"useNavigate() may be used only in the context of a <Router> component.");let i=w.useContext(gi),{basename:o,navigator:s}=w.useContext($t),{matches:c}=w.useContext(Jt),{pathname:f}=Za(),h=JSON.stringify(uu(c)),m=w.useRef(!1);return z0(()=>{m.current=!0}),w.useCallback((y,x={})=>{if(Nt(m.current,S0),!m.current)return;if(typeof y=="number"){s.go(y);return}let b=du(y,JSON.parse(h),f,x.relative==="path");i==null&&o!=="/"&&(b.pathname=b.pathname==="/"?o:ha([o,b.pathname])),(x.replace?s.replace:s.push)(b,x.state,x)},[o,s,h,f,i])}w.createContext(null);function Dl(i,{relative:o}={}){let{matches:s}=w.useContext(Jt),{pathname:c}=Za(),f=JSON.stringify(uu(s));return w.useMemo(()=>du(i,JSON.parse(f),c,o==="path"),[i,f,c,o])}function Jb(i,o){return j0(i,o)}function j0(i,o,s,c,f){ke(bi(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=w.useContext($t),{matches:m}=w.useContext(Jt),v=m[m.length-1],y=v?v.params:{},x=v?v.pathname:"/",b=v?v.pathnameBase:"/",E=v&&v.route;{let O=E&&E.path||"";k0(x,!E||O.endsWith("*")||O.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${x}" (under <Route path="${O}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${O}"> to <Route path="${O==="/"?"*":`${O}/*`}">.`)}let z=Za(),T;if(o){let O=typeof o=="string"?mi(o):o;ke(b==="/"||O.pathname?.startsWith(b),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${b}" but pathname "${O.pathname}" was given in the \`location\` prop.`),T=O}else T=z;let A=T.pathname||"/",U=A;if(b!=="/"){let O=b.replace(/^\//,"").split("/");U="/"+A.replace(/^\//,"").split("/").slice(O.length).join("/")}let D=g0(i,{pathname:U});Nt(E||D!=null,`No routes matched location "${T.pathname}${T.search}${T.hash}" `),Nt(D==null||D[D.length-1].route.element!==void 0||D[D.length-1].route.Component!==void 0||D[D.length-1].route.lazy!==void 0,`Matched leaf route at location "${T.pathname}${T.search}${T.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=e1(D&&D.map(O=>Object.assign({},O,{params:Object.assign({},y,O.params),pathname:ha([b,h.encodeLocation?h.encodeLocation(O.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:O.pathname]),pathnameBase:O.pathnameBase==="/"?b:ha([b,h.encodeLocation?h.encodeLocation(O.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:O.pathnameBase])})),m,s,c,f);return o&&_?w.createElement(Ml.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...T},navigationType:"POP"}},_):_}function Pb(){let i=l1(),o=Gb(i)?`${i.status} ${i.statusText}`:i instanceof Error?i.message:JSON.stringify(i),s=i instanceof Error?i.stack:null,c="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:c},h={padding:"2px 4px",backgroundColor:c},m=null;return m=w.createElement(w.Fragment,null,w.createElement("p",null,"💿 Hey developer 👋"),w.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",w.createElement("code",{style:h},"ErrorBoundary")," or"," ",w.createElement("code",{style:h},"errorElement")," prop on your route.")),w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},o),s?w.createElement("pre",{style:f},s):null,m)}var Wb=w.createElement(Pb,null),Fb=class extends w.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,o){return o.location!==i.location||o.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:o.error,location:o.location,revalidation:i.revalidation||o.revalidation}}componentDidCatch(i,o){this.props.unstable_onError&&this.props.unstable_onError(i,o)}render(){return this.state.error!==void 0?w.createElement(Jt.Provider,{value:this.props.routeContext},w.createElement(fu.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Ib({routeContext:i,match:o,children:s}){let c=w.useContext(gi);return c&&c.static&&c.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=o.route.id),w.createElement(Jt.Provider,{value:i},s)}function e1(i,o=[],s=null,c=null,f=null){if(i==null){if(!s)return null;if(s.errors)i=s.matches;else if(o.length===0&&!s.initialized&&s.matches.length>0)i=s.matches;else return null}let h=i,m=s?.errors;if(m!=null){let x=h.findIndex(b=>b.route.id&&m?.[b.route.id]!==void 0);ke(x>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),h=h.slice(0,Math.min(h.length,x+1))}let v=!1,y=-1;if(s)for(let x=0;x<h.length;x++){let b=h[x];if((b.route.HydrateFallback||b.route.hydrateFallbackElement)&&(y=x),b.route.id){let{loaderData:E,errors:z}=s,T=b.route.loader&&!E.hasOwnProperty(b.route.id)&&(!z||z[b.route.id]===void 0);if(b.route.lazy||T){v=!0,y>=0?h=h.slice(0,y+1):h=[h[0]];break}}}return h.reduceRight((x,b,E)=>{let z,T=!1,A=null,U=null;s&&(z=m&&b.route.id?m[b.route.id]:void 0,A=b.route.errorElement||Wb,v&&(y<0&&E===0?(k0("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),T=!0,U=null):y===E&&(T=!0,U=b.route.hydrateFallbackElement||null)));let D=o.concat(h.slice(0,E+1)),_=()=>{let O;return z?O=A:T?O=U:b.route.Component?O=w.createElement(b.route.Component,null):b.route.element?O=b.route.element:O=x,w.createElement(Ib,{match:b,routeContext:{outlet:x,matches:D,isDataRoute:s!=null},children:O})};return s&&(b.route.ErrorBoundary||b.route.errorElement||E===0)?w.createElement(Fb,{location:s.location,revalidation:s.revalidation,component:A,error:z,children:_(),routeContext:{outlet:null,matches:D,isDataRoute:!0},unstable_onError:c}):_()},null)}function pu(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function t1(i){let o=w.useContext(gi);return ke(o,pu(i)),o}function a1(i){let o=w.useContext(fo);return ke(o,pu(i)),o}function n1(i){let o=w.useContext(Jt);return ke(o,pu(i)),o}function hu(i){let o=n1(i),s=o.matches[o.matches.length-1];return ke(s.route.id,`${i} can only be used on routes that contain a unique "id"`),s.route.id}function i1(){return hu("useRouteId")}function l1(){let i=w.useContext(fu),o=a1("useRouteError"),s=hu("useRouteError");return i!==void 0?i:o.errors?.[s]}function r1(){let{router:i}=t1("useNavigate"),o=hu("useNavigate"),s=w.useRef(!1);return z0(()=>{s.current=!0}),w.useCallback(async(f,h={})=>{Nt(s.current,S0),s.current&&(typeof f=="number"?i.navigate(f):await i.navigate(f,{fromRouteId:o,...h}))},[i,o])}var _h={};function k0(i,o,s){!o&&!_h[i]&&(_h[i]=!0,Nt(!1,s))}w.memo(o1);function o1({routes:i,future:o,state:s,unstable_onError:c}){return j0(i,void 0,s,c,o)}function s1({to:i,replace:o,state:s,relative:c}){ke(bi(),"<Navigate> may be used only in the context of a <Router> component.");let{static:f}=w.useContext($t);Nt(!f,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:h}=w.useContext(Jt),{pathname:m}=Za(),v=E0(),y=du(i,uu(h),m,c==="path"),x=JSON.stringify(y);return w.useEffect(()=>{v(JSON.parse(x),{replace:o,state:s,relative:c})},[v,x,c,o,s]),null}function Kc(i){ke(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function c1({basename:i="/",children:o=null,location:s,navigationType:c="POP",navigator:f,static:h=!1}){ke(!bi(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let m=i.replace(/^\/*/,"/"),v=w.useMemo(()=>({basename:m,navigator:f,static:h,future:{}}),[m,f,h]);typeof s=="string"&&(s=mi(s));let{pathname:y="/",search:x="",hash:b="",state:E=null,key:z="default"}=s,T=w.useMemo(()=>{let A=ga(y,m);return A==null?null:{location:{pathname:A,search:x,hash:b,state:E,key:z},navigationType:c}},[m,y,x,b,E,z,c]);return Nt(T!=null,`<Router basename="${m}"> is not able to match the URL "${y}${x}${b}" because it does not start with the basename, so the <Router> won't render anything.`),T==null?null:w.createElement($t.Provider,{value:v},w.createElement(Ml.Provider,{children:o,value:T}))}function u1({children:i,location:o}){return Jb(Jc(i),o)}function Jc(i,o=[]){let s=[];return w.Children.forEach(i,(c,f)=>{if(!w.isValidElement(c))return;let h=[...o,f];if(c.type===w.Fragment){s.push.apply(s,Jc(c.props.children,h));return}ke(c.type===Kc,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ke(!c.props.index||!c.props.children,"An index route cannot have child routes.");let m={id:c.props.id||h.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(m.children=Jc(c.props.children,h)),s.push(m)}),s}var Fr="get",Ir="application/x-www-form-urlencoded";function po(i){return i!=null&&typeof i.tagName=="string"}function d1(i){return po(i)&&i.tagName.toLowerCase()==="button"}function f1(i){return po(i)&&i.tagName.toLowerCase()==="form"}function p1(i){return po(i)&&i.tagName.toLowerCase()==="input"}function h1(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function x1(i,o){return i.button===0&&(!o||o==="_self")&&!h1(i)}var Kr=null;function m1(){if(Kr===null)try{new FormData(document.createElement("form"),0),Kr=!1}catch{Kr=!0}return Kr}var g1=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Oc(i){return i!=null&&!g1.has(i)?(Nt(!1,`"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ir}"`),null):i}function b1(i,o){let s,c,f,h,m;if(f1(i)){let v=i.getAttribute("action");c=v?ga(v,o):null,s=i.getAttribute("method")||Fr,f=Oc(i.getAttribute("enctype"))||Ir,h=new FormData(i)}else if(d1(i)||p1(i)&&(i.type==="submit"||i.type==="image")){let v=i.form;if(v==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let y=i.getAttribute("formaction")||v.getAttribute("action");if(c=y?ga(y,o):null,s=i.getAttribute("formmethod")||v.getAttribute("method")||Fr,f=Oc(i.getAttribute("formenctype"))||Oc(v.getAttribute("enctype"))||Ir,h=new FormData(v,i),!m1()){let{name:x,type:b,value:E}=i;if(b==="image"){let z=x?`${x}.`:"";h.append(`${z}x`,"0"),h.append(`${z}y`,"0")}else x&&h.append(x,E)}}else{if(po(i))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Fr,c=null,f=Ir,m=i}return h&&f==="text/plain"&&(m=h,h=void 0),{action:c,method:s.toLowerCase(),encType:f,formData:h,body:m}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function xu(i,o){if(i===!1||i===null||typeof i>"u")throw new Error(o)}function y1(i,o,s){let c=typeof i=="string"?new URL(i,typeof window>"u"?"server://singlefetch/":window.location.origin):i;return c.pathname==="/"?c.pathname=`_root.${s}`:o&&ga(c.pathname,o)==="/"?c.pathname=`${o.replace(/\/$/,"")}/_root.${s}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${s}`,c}async function v1(i,o){if(i.id in o)return o[i.id];try{let s=await import(i.module);return o[i.id]=s,s}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function w1(i){return i==null?!1:i.href==null?i.rel==="preload"&&typeof i.imageSrcSet=="string"&&typeof i.imageSizes=="string":typeof i.rel=="string"&&typeof i.href=="string"}async function S1(i,o,s){let c=await Promise.all(i.map(async f=>{let h=o.routes[f.route.id];if(h){let m=await v1(h,s);return m.links?m.links():[]}return[]}));return k1(c.flat(1).filter(w1).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?{...f,rel:"prefetch",as:"style"}:{...f,rel:"prefetch"}))}function Bh(i,o,s,c,f,h){let m=(y,x)=>s[x]?y.route.id!==s[x].route.id:!0,v=(y,x)=>s[x].pathname!==y.pathname||s[x].route.path?.endsWith("*")&&s[x].params["*"]!==y.params["*"];return h==="assets"?o.filter((y,x)=>m(y,x)||v(y,x)):h==="data"?o.filter((y,x)=>{let b=c.routes[y.route.id];if(!b||!b.hasLoader)return!1;if(m(y,x)||v(y,x))return!0;if(y.route.shouldRevalidate){let E=y.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(i,window.origin),nextParams:y.params,defaultShouldRevalidate:!0});if(typeof E=="boolean")return E}return!0}):[]}function z1(i,o,{includeHydrateFallback:s}={}){return E1(i.map(c=>{let f=o.routes[c.route.id];if(!f)return[];let h=[f.module];return f.clientActionModule&&(h=h.concat(f.clientActionModule)),f.clientLoaderModule&&(h=h.concat(f.clientLoaderModule)),s&&f.hydrateFallbackModule&&(h=h.concat(f.hydrateFallbackModule)),f.imports&&(h=h.concat(f.imports)),h}).flat(1))}function E1(i){return[...new Set(i)]}function j1(i){let o={},s=Object.keys(i).sort();for(let c of s)o[c]=i[c];return o}function k1(i,o){let s=new Set;return new Set(o),i.reduce((c,f)=>{let h=JSON.stringify(j1(f));return s.has(h)||(s.add(h),c.push({key:h,link:f})),c},[])}function T0(){let i=w.useContext(gi);return xu(i,"You must render this element inside a <DataRouterContext.Provider> element"),i}function T1(){let i=w.useContext(fo);return xu(i,"You must render this element inside a <DataRouterStateContext.Provider> element"),i}var mu=w.createContext(void 0);mu.displayName="FrameworkContext";function A0(){let i=w.useContext(mu);return xu(i,"You must render this element inside a <HydratedRouter> element"),i}function A1(i,o){let s=w.useContext(mu),[c,f]=w.useState(!1),[h,m]=w.useState(!1),{onFocus:v,onBlur:y,onMouseEnter:x,onMouseLeave:b,onTouchStart:E}=o,z=w.useRef(null);w.useEffect(()=>{if(i==="render"&&m(!0),i==="viewport"){let U=_=>{_.forEach(O=>{m(O.isIntersecting)})},D=new IntersectionObserver(U,{threshold:.5});return z.current&&D.observe(z.current),()=>{D.disconnect()}}},[i]),w.useEffect(()=>{if(c){let U=setTimeout(()=>{m(!0)},100);return()=>{clearTimeout(U)}}},[c]);let T=()=>{f(!0)},A=()=>{f(!1),m(!1)};return s?i!=="intent"?[h,z,{}]:[h,z,{onFocus:Sl(v,T),onBlur:Sl(y,A),onMouseEnter:Sl(x,T),onMouseLeave:Sl(b,A),onTouchStart:Sl(E,T)}]:[!1,z,{}]}function Sl(i,o){return s=>{i&&i(s),s.defaultPrevented||o(s)}}function R1({page:i,...o}){let{router:s}=T0(),c=w.useMemo(()=>g0(s.routes,i,s.basename),[s.routes,i,s.basename]);return c?w.createElement(D1,{page:i,matches:c,...o}):null}function M1(i){let{manifest:o,routeModules:s}=A0(),[c,f]=w.useState([]);return w.useEffect(()=>{let h=!1;return S1(i,o,s).then(m=>{h||f(m)}),()=>{h=!0}},[i,o,s]),c}function D1({page:i,matches:o,...s}){let c=Za(),{manifest:f,routeModules:h}=A0(),{basename:m}=T0(),{loaderData:v,matches:y}=T1(),x=w.useMemo(()=>Bh(i,o,y,f,c,"data"),[i,o,y,f,c]),b=w.useMemo(()=>Bh(i,o,y,f,c,"assets"),[i,o,y,f,c]),E=w.useMemo(()=>{if(i===c.pathname+c.search+c.hash)return[];let A=new Set,U=!1;if(o.forEach(_=>{let O=f.routes[_.route.id];!O||!O.hasLoader||(!x.some(B=>B.route.id===_.route.id)&&_.route.id in v&&h[_.route.id]?.shouldRevalidate||O.hasClientLoader?U=!0:A.add(_.route.id))}),A.size===0)return[];let D=y1(i,m,"data");return U&&A.size>0&&D.searchParams.set("_routes",o.filter(_=>A.has(_.route.id)).map(_=>_.route.id).join(",")),[D.pathname+D.search]},[m,v,c,f,x,o,i,h]),z=w.useMemo(()=>z1(b,f),[b,f]),T=M1(b);return w.createElement(w.Fragment,null,E.map(A=>w.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...s})),z.map(A=>w.createElement("link",{key:A,rel:"modulepreload",href:A,...s})),T.map(({key:A,link:U})=>w.createElement("link",{key:A,nonce:s.nonce,...U})))}function C1(...i){return o=>{i.forEach(s=>{typeof s=="function"?s(o):s!=null&&(s.current=o)})}}var R0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{R0&&(window.__reactRouterVersion="7.9.4")}catch{}function O1({basename:i,children:o,window:s}){let c=w.useRef();c.current==null&&(c.current=vb({window:s,v5Compat:!0}));let f=c.current,[h,m]=w.useState({action:f.action,location:f.location}),v=w.useCallback(y=>{w.startTransition(()=>m(y))},[m]);return w.useLayoutEffect(()=>f.listen(v),[f,v]),w.createElement(c1,{basename:i,children:o,location:h.location,navigationType:h.action,navigator:f})}var M0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,D0=w.forwardRef(function({onClick:o,discover:s="render",prefetch:c="none",relative:f,reloadDocument:h,replace:m,state:v,target:y,to:x,preventScrollReset:b,viewTransition:E,...z},T){let{basename:A}=w.useContext($t),U=typeof x=="string"&&M0.test(x),D,_=!1;if(typeof x=="string"&&U&&(D=x,R0))try{let ee=new URL(window.location.href),F=x.startsWith("//")?new URL(ee.protocol+x):new URL(x),le=ga(F.pathname,A);F.origin===ee.origin&&le!=null?x=le+F.search+F.hash:_=!0}catch{Nt(!1,`<Link to="${x}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let O=Zb(x,{relative:f}),[B,X,Q]=A1(c,z),q=_1(x,{replace:m,state:v,target:y,preventScrollReset:b,relative:f,viewTransition:E});function V(ee){o&&o(ee),ee.defaultPrevented||q(ee)}let ae=w.createElement("a",{...z,...Q,href:D||O,onClick:_||h?o:V,ref:C1(T,X),target:y,"data-discover":!U&&s==="render"?"true":void 0});return B&&!U?w.createElement(w.Fragment,null,ae,w.createElement(R1,{page:O})):ae});D0.displayName="Link";var N1=w.forwardRef(function({"aria-current":o="page",caseSensitive:s=!1,className:c="",end:f=!1,style:h,to:m,viewTransition:v,children:y,...x},b){let E=Dl(m,{relative:x.relative}),z=Za(),T=w.useContext(fo),{navigator:A,basename:U}=w.useContext($t),D=T!=null&&q1(E)&&v===!0,_=A.encodeLocation?A.encodeLocation(E).pathname:E.pathname,O=z.pathname,B=T&&T.navigation&&T.navigation.location?T.navigation.location.pathname:null;s||(O=O.toLowerCase(),B=B?B.toLowerCase():null,_=_.toLowerCase()),B&&U&&(B=ga(B,U)||B);const X=_!=="/"&&_.endsWith("/")?_.length-1:_.length;let Q=O===_||!f&&O.startsWith(_)&&O.charAt(X)==="/",q=B!=null&&(B===_||!f&&B.startsWith(_)&&B.charAt(_.length)==="/"),V={isActive:Q,isPending:q,isTransitioning:D},ae=Q?o:void 0,ee;typeof c=="function"?ee=c(V):ee=[c,Q?"active":null,q?"pending":null,D?"transitioning":null].filter(Boolean).join(" ");let F=typeof h=="function"?h(V):h;return w.createElement(D0,{...x,"aria-current":ae,className:ee,ref:b,style:F,to:m,viewTransition:v},typeof y=="function"?y(V):y)});N1.displayName="NavLink";var $1=w.forwardRef(({discover:i="render",fetcherKey:o,navigate:s,reloadDocument:c,replace:f,state:h,method:m=Fr,action:v,onSubmit:y,relative:x,preventScrollReset:b,viewTransition:E,...z},T)=>{let A=H1(),U=Y1(v,{relative:x}),D=m.toLowerCase()==="get"?"get":"post",_=typeof v=="string"&&M0.test(v),O=B=>{if(y&&y(B),B.defaultPrevented)return;B.preventDefault();let X=B.nativeEvent.submitter,Q=X?.getAttribute("formmethod")||m;A(X||B.currentTarget,{fetcherKey:o,method:Q,navigate:s,replace:f,state:h,relative:x,preventScrollReset:b,viewTransition:E})};return w.createElement("form",{ref:T,method:D,action:U,onSubmit:c?y:O,...z,"data-discover":!_&&i==="render"?"true":void 0})});$1.displayName="Form";function U1(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function C0(i){let o=w.useContext(gi);return ke(o,U1(i)),o}function _1(i,{target:o,replace:s,state:c,preventScrollReset:f,relative:h,viewTransition:m}={}){let v=E0(),y=Za(),x=Dl(i,{relative:h});return w.useCallback(b=>{if(x1(b,o)){b.preventDefault();let E=s!==void 0?s:Tl(y)===Tl(x);v(i,{replace:E,state:c,preventScrollReset:f,relative:h,viewTransition:m})}},[y,v,x,s,c,o,i,f,h,m])}var B1=0,L1=()=>`__${String(++B1)}__`;function H1(){let{router:i}=C0("useSubmit"),{basename:o}=w.useContext($t),s=i1();return w.useCallback(async(c,f={})=>{let{action:h,method:m,encType:v,formData:y,body:x}=b1(c,o);if(f.navigate===!1){let b=f.fetcherKey||L1();await i.fetch(b,s,f.action||h,{preventScrollReset:f.preventScrollReset,formData:y,body:x,formMethod:f.method||m,formEncType:f.encType||v,flushSync:f.flushSync})}else await i.navigate(f.action||h,{preventScrollReset:f.preventScrollReset,formData:y,body:x,formMethod:f.method||m,formEncType:f.encType||v,replace:f.replace,state:f.state,fromRouteId:s,flushSync:f.flushSync,viewTransition:f.viewTransition})},[i,o,s])}function Y1(i,{relative:o}={}){let{basename:s}=w.useContext($t),c=w.useContext(Jt);ke(c,"useFormAction must be used inside a RouteContext");let[f]=c.matches.slice(-1),h={...Dl(i||".",{relative:o})},m=Za();if(i==null){h.search=m.search;let v=new URLSearchParams(h.search),y=v.getAll("index");if(y.some(b=>b==="")){v.delete("index"),y.filter(E=>E).forEach(E=>v.append("index",E));let b=v.toString();h.search=b?`?${b}`:""}}return(!i||i===".")&&f.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(h.pathname=h.pathname==="/"?s:ha([s,h.pathname])),Tl(h)}function q1(i,{relative:o}={}){let s=w.useContext(w0);ke(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=C0("useViewTransitionState"),f=Dl(i,{relative:o});if(!s.isTransitioning)return!1;let h=ga(s.currentLocation.pathname,c)||s.currentLocation.pathname,m=ga(s.nextLocation.pathname,c)||s.nextLocation.pathname;return no(f.pathname,m)!=null||no(f.pathname,h)!=null}var G1=x0();u.div`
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
  stroke: ${ao.RING_LINE};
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
`;const X1=m0.bowType,Q1=Vc.find(i=>i.label==="18m")||Vc[1],V1=m0.targetSize,Nc={defaultBowType:X1,defaultDistance:Q1,defaultTargetSize:V1},Z1=co.displayName.minLength,pi=co.displayName.maxLength,K1=co.displayName.pattern,Jr={displayName:co.displayName.messages},O0=w.createContext(void 0);function gu(){const i=w.useContext(O0);if(i===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return i}function Lh(i){const o={};if(i.displayName!==void 0){const s=i.displayName.trim();s.length>0?s.length<Z1?o.displayName=Jr.displayName.tooShort:s.length>pi?o.displayName=Jr.displayName.tooLong:K1.test(s)||(o.displayName=Jr.displayName.invalid):i.displayName.length>pi&&(o.displayName=Jr.displayName.tooLong)}return o}function bu(){const{profile:i,isLoading:o,refreshProfile:s}=gu(),[c,f]=w.useState({}),h=w.useCallback(y=>Lh({displayName:y}).displayName||null,[]),m=w.useCallback(async y=>{const x=Lh(y);if(f(x),Object.keys(x).length>0)return!1;try{const b={displayName:y.displayName.trim(),defaultBowType:y.defaultBowType,defaultDistance:y.defaultDistance,defaultTargetSize:y.defaultTargetSize};return await Qt.createOrUpdateProfile(b),await s(),f({}),setTimeout(async()=>{try{const E=await Qt.getProfile();if(E){const z={...E,createdAt:E.createdAt||Date.now(),updatedAt:E.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:z}}))}}catch{}},100),!0}catch{return!1}},[s]),v=w.useCallback(async()=>{try{f({})}catch{}},[]);return{profile:i,isLoading:o,validationErrors:c,hasProfile:i!==null,saveProfile:m,validateDisplayName:h,clearProfile:v}}function yu(){const{profile:i}=bu();return{defaultBowType:i?.defaultBowType||Nc.defaultBowType,defaultDistance:i?.defaultDistance||Nc.defaultDistance,defaultTargetSize:i?.defaultTargetSize||Nc.defaultTargetSize,profileUpdatedAt:i?.updatedAt||0}}function Xt(i){return`/darts/${i.replace(/^\//,"")}`}const Hh={compound:{type:"compound",displayName:"Compound",iconPath:Xt("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Xt("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Xt("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Xt("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Xt("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Xt("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function N0(i,o){const{defaultBowType:s}=yu(),[c,f]=w.useState(s);w.useEffect(()=>{f(s)},[s]),w.useEffect(()=>{const x=b=>{const E=b.detail.profile;f(E.defaultBowType)};return window.addEventListener("profileUpdated",x),()=>window.removeEventListener("profileUpdated",x)},[]);const h=c,m=Object.values(Hh),v=w.useCallback(x=>{f(x)},[o]),y=Hh[h];return{selectedBowType:h,selectedBowTypeConfig:y,availableBowTypes:m,selectBowType:v}}const Yh=u.div`
  width: ${i=>i.$size}px;
  height: ${i=>i.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,J1=u.img`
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
`,P1=u.div`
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
`,vu=({iconPath:i,alt:o,size:s=24,className:c})=>{const[f,h]=w.useState("loading"),m=()=>{h("loaded")},v=()=>{h("error")},y=o.charAt(0).toUpperCase();return f==="error"?d.jsx(Yh,{$size:s,className:c,children:d.jsx(P1,{$size:s,title:o,children:y})}):d.jsx(Yh,{$size:s,className:c,children:d.jsx(J1,{src:i,alt:o,$size:s,className:f,onLoad:m,onError:v})})},W1=u.div`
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
`,F1=u.div`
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
`,I1=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,ey=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,ty=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,ay=u.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,ny=u.button`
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
`,iy=u.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,ly=u.button`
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
`,$0=({isOpen:i,selectedBowType:o,availableBowTypes:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),m=w.useRef({});w.useEffect(()=>{if(!i)return;const x=E=>{E.key==="Escape"&&f()},b=E=>{h.current&&!h.current.contains(E.target)&&f()};return document.addEventListener("keydown",x),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",x),document.removeEventListener("mousedown",b)}},[i,f]),w.useEffect(()=>{if(i){const x=m.current[o];x?x.focus():h.current?.querySelector("button[data-bow-type]")?.focus()}},[i,o]);const v=x=>{c(x),f()},y=x=>{const b=x.target;if(!b.closest('[role="radio"]'))return;const E=b.getAttribute("data-bow-type"),z=s.findIndex(U=>U.type===E);if(z===-1)return;const T=window.innerWidth<=768?2:3;let A=-1;switch(x.key){case"Enter":case" ":x.preventDefault(),v(E);return;case"ArrowRight":x.preventDefault(),A=(z+1)%s.length;break;case"ArrowLeft":x.preventDefault(),A=(z-1+s.length)%s.length;break;case"ArrowDown":x.preventDefault(),A=z+T,A>=s.length&&(A=A%T,A>=s.length&&(A=s.length-1));break;case"ArrowUp":x.preventDefault(),A=z-T,A<0&&(A=Math.floor((s.length-1)/T)*T+z%T,A>=s.length&&(A=s.length-1));break;default:return}if(A!==-1){const U=s[A].type;m.current[U]?.focus()}};return i?d.jsx(W1,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:d.jsxs(F1,{ref:h,children:[d.jsxs(I1,{children:[d.jsx(ey,{id:"bow-type-modal-title",children:"Select Bow Type"}),d.jsx(ly,{onClick:f,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),d.jsx(ty,{children:d.jsx(ay,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:y,children:s.map(x=>d.jsxs(ny,{ref:b=>{m.current[x.type]=b},$isSelected:o===x.type,onClick:()=>v(x.type),"data-bow-type":x.type,role:"radio","aria-checked":o===x.type,"aria-label":`Select ${x.displayName} bow`,title:`Select ${x.displayName} bow`,children:[d.jsx(vu,{iconPath:x.iconPath,alt:`${x.displayName} bow icon`,size:32}),d.jsx(iy,{children:x.displayName})]},x.type))})})]})}):null},ry=u.button`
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
`,oy=u.div`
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
`,sy=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({className:i,"data-testid":o})=>{const{selectedBowType:s,selectedBowTypeConfig:c,availableBowTypes:f,selectBowType:h}=N0(),[m,v]=w.useState(!1),y=()=>{v(!0)},x=()=>{v(!1)},b=E=>{h(E)};return d.jsxs(sy,{className:i,"data-testid":o,children:[d.jsxs(ry,{onClick:y,"aria-label":`Current bow type: ${c.displayName}. Click to change bow type.`,title:`Current: ${c.displayName} bow`,"data-testid":"bow-type-selector-button",children:[d.jsx(vu,{iconPath:c.iconPath,alt:`${c.displayName} bow`,size:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c.displayName}),d.jsx(oy,{"aria-hidden":"true"})]}),d.jsx($0,{isOpen:m,selectedBowType:s,availableBowTypes:f,onSelect:b,onClose:x})]})});const qh={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:Wr["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:Wr["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:Wr["122cm"].totalDiameter}};function U0(i,o){const{defaultTargetSize:s}=yu(),[c,f]=w.useState(s);w.useEffect(()=>{f(s)},[s]),w.useEffect(()=>{const x=b=>{const E=b.detail.profile;f(E.defaultTargetSize)};return window.addEventListener("profileUpdated",x),()=>window.removeEventListener("profileUpdated",x)},[]);const h=i?.targetSize??c,m=Object.values(qh),v=w.useCallback(x=>{f(x),o?.(x)},[o]),y=qh[h];return{selectedTargetSize:h,selectedTargetConfig:y,availableTargetSizes:m,selectTargetSize:v}}const cy=u.div`
  width: ${i=>i.$iconSize}px;
  height: ${i=>i.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,uy=u.div`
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
`,wu=({size:i,iconSize:o=24,className:s})=>d.jsx(cy,{$iconSize:o,className:s,children:d.jsx(uy,{$iconSize:o,$targetSize:i})}),dy=u.div`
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
`,fy=u.div`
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
`,py=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,hy=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,xy=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,my=u.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,gy=u.button`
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
`,by=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,yy=u.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,vy=u.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,wy=u.button`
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
`,_0=({isOpen:i,selectedTargetSize:o,availableTargetSizes:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),m=w.useRef({});w.useEffect(()=>{if(!i)return;const x=E=>{E.key==="Escape"&&f()},b=E=>{h.current&&!h.current.contains(E.target)&&f()};return document.addEventListener("keydown",x),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",x),document.removeEventListener("mousedown",b)}},[i,f]),w.useEffect(()=>{if(i){const x=m.current[o];x?x.focus():h.current?.querySelector("button[data-target-size]")?.focus()}},[i,o]);const v=x=>{c(x),f()},y=x=>{const b=x.target;if(!b.closest('[role="radio"]'))return;const E=b.getAttribute("data-target-size"),z=s.findIndex(A=>A.size===E);if(z===-1)return;let T=-1;switch(x.key){case"Enter":case" ":x.preventDefault(),v(E);return;case"ArrowDown":x.preventDefault(),T=(z+1)%s.length;break;case"ArrowUp":x.preventDefault(),T=(z-1+s.length)%s.length;break;default:return}if(T!==-1){const A=s[T].size;m.current[A]?.focus()}};return i?d.jsx(dy,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:d.jsxs(fy,{ref:h,children:[d.jsxs(py,{children:[d.jsx(hy,{id:"target-size-modal-title",children:"Select Target Size"}),d.jsx(wy,{onClick:f,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),d.jsx(xy,{children:d.jsx(my,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:y,children:s.map(x=>d.jsxs(gy,{ref:b=>{m.current[x.size]=b},$isSelected:o===x.size,onClick:()=>v(x.size),"data-target-size":x.size,"data-testid":`target-size-option-${x.size}`,role:"radio","aria-checked":o===x.size,"aria-label":`Select ${x.displayName} target size. ${x.description}.`,title:`Select ${x.displayName} target size`,children:[d.jsx(wu,{size:x.size,iconSize:40}),d.jsxs(by,{children:[d.jsx(yy,{children:x.displayName}),d.jsx(vy,{children:x.description})]})]},x.size))})})]})}):null},Sy=u.button`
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
`,zy=u.div`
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
`,Ey=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({currentEnd:i,onSelect:o,className:s,"data-testid":c})=>{const{selectedTargetSize:f,selectedTargetConfig:h,availableTargetSizes:m,selectTargetSize:v}=U0(i,o),[y,x]=w.useState(!1),b=()=>{x(!0)},E=()=>{x(!1)},z=T=>{v(T)};return d.jsxs(Ey,{className:s,"data-testid":c,children:[d.jsxs(Sy,{onClick:b,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${h.displayName}. Click to change target size.`,title:`Current: ${h.displayName} target`,"data-testid":"target-size-selector-button",children:[d.jsx(wu,{size:f,iconSize:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:h.displayName}),d.jsx(zy,{"aria-hidden":"true"})]}),d.jsx(_0,{isOpen:y,selectedTargetSize:f,availableTargetSizes:m,onSelect:z,onClose:E})]})});function B0(){const{profilePictureUrl:i,profilePictureMetadata:o,isLoading:s,refreshProfilePicture:c}=gu(),[f,h]=w.useState(null),[m,v]=w.useState(null),y=w.useCallback(async T=>{try{if(T.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(T.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await Qt.uploadProfilePicture(T),await c(),m&&URL.revokeObjectURL(m),h(null),v(null),!0}catch(U){const D=U;if(D.message?.includes("profile")||D.status===404){const _=URL.createObjectURL(T);return h(T),v(_),!0}else throw U}}catch{return!1}},[m,c]),x=w.useCallback(async()=>{try{return await Qt.deleteProfilePicture(),await c(),!0}catch{return!1}},[c]),b=w.useCallback(async()=>{if(!f)return!1;try{return await Qt.uploadProfilePicture(f),m&&URL.revokeObjectURL(m),h(null),v(null),await c(),!0}catch{return!1}},[f,m,c]),E=w.useCallback(()=>{m&&URL.revokeObjectURL(m),h(null),v(null)},[m]),z=m||i;return{profilePictureUrl:z,metadata:o,isLoading:s,hasProfilePicture:z!==null,hasTemporaryImage:f!==null,uploadProfilePicture:y,deleteProfilePicture:x,saveTemporaryImage:b,clearTemporaryImage:E}}const hi=new Map;async function Pc(i,o){try{const s=hi.get(i);if(s)return s;const c=await fetch(i,{headers:{"X-Session-Token":o}});if(!c.ok)return null;const f=await c.blob(),h=URL.createObjectURL(f);return hi.set(i,h),h}catch{return null}}function L0(i){return hi.get(i)}function Wc(i,o){hi.set(i,o)}function jy(){hi.forEach(i=>URL.revokeObjectURL(i)),hi.clear()}const B4=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:Wc,clearBlobUrlCache:jy,getCachedBlobUrl:L0,preloadImageToCache:Pc},Symbol.toStringTag,{value:"Module"})),ky=u.img`
  /* Inherit all styling from parent */
`,Su=u.div`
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
`,Ty=u(Su)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,Ay=u(Su)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,zu=({src:i,alt:o,className:s,onError:c,sessionToken:f,style:h,onLoad:m,draggable:v,"data-testid":y})=>{const[x,b]=w.useState(null),[E,z]=w.useState(!1),[T,A]=w.useState(!0),U=w.useRef(null),D=w.useRef("");return w.useEffect(()=>{if(!i){A(!1);return}const _=L0(i);if(_){b(_),z(!1),A(!1),D.current=i;return}return A(!0),z(!1),D.current=i,U.current&&U.current.abort(),U.current=new AbortController,(async()=>{try{const B=f||await Qa();if(!B)throw new Error("No session token available");const X=await fetch(i,{headers:{"X-Session-Token":B},signal:U.current?.signal});if(!X.ok)throw new Error(`HTTP ${X.status}`);const Q=await X.blob(),q=URL.createObjectURL(Q);Wc(i,q),b(q),z(!1),A(!1)}catch(B){if(B instanceof Error&&B.name==="AbortError")return;try{const X=await fetch(i,{signal:U.current?.signal});if(!X.ok)throw new Error(`HTTP ${X.status}`);const Q=await X.blob(),q=URL.createObjectURL(Q);Wc(i,q),b(q),z(!1),A(!1)}catch(X){if(X instanceof Error&&X.name==="AbortError")return;Qa().then(Q=>{}),z(!0),A(!1),c?.()}}})(),()=>{U.current&&U.current.abort()}},[i,f,c]),T?d.jsx(Ty,{className:s,style:h,children:"Loading image..."}):E?d.jsx(Ay,{className:s,style:h,children:"Failed to load image"}):x?d.jsx(ky,{src:x,alt:o,className:s,style:h,onLoad:m,draggable:v,"data-testid":y}):d.jsx(Su,{className:s,children:"No image available"})},Ry=u.button`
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
`,My=u.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,Dy=u.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,Cy=u(zu)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,Oy=u.svg`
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
`;w.memo(ma.forwardRef(({onClick:i,className:o,"data-testid":s},c)=>{const{profile:f}=bu(),{profilePictureUrl:h,hasProfilePicture:m}=B0(),[v,y]=w.useState(null),[x,b]=w.useState(!1);w.useEffect(()=>{const U=D=>{y(D.detail.profile)};return window.addEventListener("profileUpdated",U),()=>window.removeEventListener("profileUpdated",U)},[]),w.useEffect(()=>{b(!1)},[h]);const E=v||f,z=E!==null,T=U=>{const D=U.split(" ").filter(Boolean);return D.length===0?"":D.length===1?D[0][0].toUpperCase():(D[0][0]+D[D.length-1][0]).toUpperCase()},A=()=>m&&h&&!x?d.jsx(Cy,{src:h,alt:"Profile Picture",onError:()=>{b(!0)}}):z&&E?.displayName?d.jsx(Dy,{children:T(E.displayName)}):d.jsx(My,{src:Xt("/images/silhouette.png"),alt:"Profile Silhouette"});return d.jsxs(Ry,{ref:c,$hasProfile:z||m,onClick:i,className:o,"data-testid":s,"aria-label":z?"Edit profile":"Create profile",title:z?"Edit profile":"Create profile",children:[A(),d.jsx(Oy,{$hasProfile:z||m,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:d.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function H0(i,o,s){const{defaultDistance:c}=yu(),[f,h]=w.useState(c);w.useEffect(()=>{h(c)},[c]),w.useEffect(()=>{const x=b=>{const E=b.detail.profile;h(E.defaultDistance)};return window.addEventListener("profileUpdated",x),()=>window.removeEventListener("profileUpdated",x)},[]);const m=i?.arrows&&i.arrows.length>0&&i.distance?i.distance:s??f,v=Vc,y=w.useCallback(x=>{h(x),o?.(x)},[o]);return{selectedDistance:m,availableDistances:v,selectDistance:y}}const Ny=u.div`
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
`,$y=u.div`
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
`,Uy=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,_y=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,By=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,Ly=u.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,Hy=u.button`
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
`,Yy=u.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,qy=u.button`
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
`,Y0=({isOpen:i,selectedDistance:o,availableDistances:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),m=w.useRef({});w.useEffect(()=>{if(!i)return;const x=E=>{E.key==="Escape"&&f()},b=E=>{h.current&&!h.current.contains(E.target)&&f()};return document.addEventListener("keydown",x),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",x),document.removeEventListener("mousedown",b)}},[i,f]),w.useEffect(()=>{if(i){const x=m.current[o.label];x&&x.focus()}},[i,o]);const v=x=>{c(x),f()},y=x=>{const b=x.target;if(!b.closest('[role="radio"]'))return;const E=b.getAttribute("data-distance"),z=s.findIndex(U=>U.label===E);if(z===-1)return;let T=-1;const A=window.innerWidth<=768?2:3;switch(x.key){case"Enter":case" ":x.preventDefault(),v(s[z]);return;case"ArrowRight":x.preventDefault(),T=(z+1)%s.length;break;case"ArrowLeft":x.preventDefault(),T=(z-1+s.length)%s.length;break;case"ArrowDown":x.preventDefault(),T=z+A,T>=s.length&&(T=T%A,T>=s.length&&(T=s.length-1));break;case"ArrowUp":x.preventDefault(),T=z-A,T<0&&(T=Math.floor((s.length-1)/A)*A+z%A,T>=s.length&&(T=s.length-1));break;default:return}if(T!==-1){const U=s[T];m.current[U.label]?.focus()}};return i?d.jsx(Ny,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:d.jsxs($y,{ref:h,children:[d.jsxs(Uy,{children:[d.jsx(_y,{id:"distance-modal-title",children:"Select Distance"}),d.jsx(qy,{onClick:f,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),d.jsx(By,{children:d.jsx(Ly,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:y,children:s.map(x=>d.jsx(Hy,{ref:b=>{m.current[x.label]=b},$isSelected:o.label===x.label,onClick:()=>v(x),"data-distance":x.label,role:"radio","aria-checked":o.label===x.label,"aria-label":`Select ${x.label}`,title:`Select ${x.label}`,children:d.jsx(Yy,{children:x.label})},x.label))})})]})}):null},Gy=u.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,Xy=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,Qy=u.div`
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
`,Vy=u(zu)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,Zy=u.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,Ky=u.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,$c=u.button`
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
`,Jy=u.input`
  display: none;
`,Uc=u.div`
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
`,Py=u.div`
  font-size: 12px;
  color: #ef4444;
`,Wy=u.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,Fy=({className:i})=>{const{profilePictureUrl:o,hasProfilePicture:s,isLoading:c,uploadProfilePicture:f,deleteProfilePicture:h,saveTemporaryImage:m,hasTemporaryImage:v}=B0(),y=w.useRef(null),[x,b]=w.useState(null),[E,z]=w.useState(!1),T=w.useCallback(()=>{b("Failed to load profile picture")},[]);ma.useEffect(()=>{const _=async()=>{if(v)try{await m()}catch{}};if(v)return window.addEventListener("profileUpdated",_),()=>window.removeEventListener("profileUpdated",_)},[v,m]);const A=()=>{b(null),y.current?.click()},U=async _=>{const O=_.target.files?.[0];if(O){z(!0),b(null);try{await f(O)||b("Failed to upload profile picture")}catch(B){b(B instanceof Error?B.message:"Upload failed")}finally{z(!1),y.current&&(y.current.value="")}}},D=async()=>{z(!0),b(null);try{await h()||b("Failed to delete profile picture")}catch(_){b(_ instanceof Error?_.message:"Delete failed")}finally{z(!1)}};return d.jsxs(Gy,{className:i,"data-testid":"profile-picture-upload",children:[d.jsx(Qy,{"data-testid":"profile-picture-container",children:s&&o?d.jsx(Vy,{src:o,alt:"Profile Picture",onError:T,"data-testid":"profile-picture-preview"}):d.jsx(Zy,{"data-testid":"profile-picture-placeholder",children:"👤"})}),d.jsxs(Xy,{children:[d.jsx(Ky,{children:s?d.jsxs(d.Fragment,{children:[d.jsx($c,{type:"button",$variant:"secondary",onClick:A,disabled:c||E,"data-testid":"change-photo-button",children:E?d.jsx(Uc,{}):"Change"}),d.jsx($c,{type:"button",$variant:"danger",onClick:D,disabled:c||E,"data-testid":"remove-photo-button",children:E?d.jsx(Uc,{}):"Remove"})]}):d.jsx($c,{type:"button",$variant:"primary",onClick:A,disabled:c||E,"data-testid":"add-photo-button",children:E?d.jsx(Uc,{}):"Add Photo"})}),d.jsx(Wy,{children:"Supports JPEG, PNG, WebP up to 5MB"}),x&&d.jsx(Py,{"data-testid":"upload-error",children:x})]}),d.jsx(Jy,{ref:y,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:U})]})};function Iy(){navigator.storage?.persist&&navigator.storage.persisted().then(i=>i?!0:navigator.storage.persist()).then(i=>{}).catch(i=>{})}const q0="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",Cl=4,Eu=20,G0=uo.backupFormat,X0=1;class eo extends Error{}const yi=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),ho=i=>typeof i=="string",Kt=i=>typeof i=="string"&&i.length>0,Ee=i=>typeof i=="number"&&Number.isFinite(i),yn=i=>Number.isInteger(i)&&i>=0,wn=i=>typeof i=="boolean",ev=i=>i===null||Ee(i),Gh=i=>i===void 0||Ee(i),tv=i=>i==null||ho(i),Q0=i=>o=>typeof o=="string"&&i.includes(o),V0=Q0(Fg),Z0=Q0(Ig),K0=i=>typeof i=="string"&&/\d/.test(i),av=i=>Number.isInteger(i)&&i>=0&&i<=10,Fc=i=>i===void 0||wn(i),_c=i=>i===void 0||yn(i),nv=new Set([...Array.from({length:21},(i,o)=>o),25]),Xh=i=>yi(i)&&nv.has(i.segment)&&[0,1,2,3].includes(i.multiplier)&&i.segment===0==(i.multiplier===0)&&!(i.segment===25&&i.multiplier===3),iv=i=>i===void 0||Xh(i)&&(i.aim===void 0||i.aim===null||Xh(i.aim)&&i.aim.multiplier>0)&&Fc(i.edited),lv=i=>i===void 0||yi(i)&&Ee(i.scored)&&_c(i.remainingBefore)&&_c(i.remainingAfter)&&Fc(i.bust)&&Fc(i.checkout)&&(i.player===void 0||yn(i.player)&&i.player<Cl)&&_c(i.marks),rv=i=>Array.isArray(i)&&i.length>=1&&i.length<=Cl&&i.every(o=>typeof o=="string"&&o.trim()!==""&&o.length<=Eu),ov=i=>i===void 0||yi(i)&&(i.mode==="practice"||i.mode==="x01"&&(i.start===301||i.start===501)&&wn(i.doubleIn)&&wn(i.doubleOut)||i.mode==="cricket"&&rv(i.players)),J0=i=>typeof i=="string"&&/^data:[^,]*;base64,/.test(i),sv={id:Kt,display_name:ho,default_bow_type:V0,default_distance:K0,default_target_size:Z0,created_at:Ee,updated_at:Ee},cv={id:Kt,start_time:Ee,end_time:ev,total_score:Ee,arrow_count:yn,x_count:yn,ten_count:yn,average:Ee,is_complete:wn,round_id:tv,created_at:Ee,seq:Ee},uv={id:Kt,session_id:Kt,end_number:yn,end_total:Ee,num_arrows:yn,target_size:Z0,distance:K0,bow_type:V0,created_at:Ee,seq:Ee},dv={id:Kt,end_id:Kt,x_coord:Ee,y_coord:Ee,score:av,is_x_ring:wn,is_miss:wn,hit_timestamp:Ee,created_at:Ee,seq:Ee},fv={...cv,game:ov},pv={...uv,visit:lv},hv={...dv,score:i=>Number.isInteger(i)&&i>=0&&i<=60,dart:iv},xv={id:Kt,dataUrl:J0,mimeType:ho,fileSize:Ee,width:Ee,height:Ee,createdAt:Ee,updatedAt:Ee},mv={id:Kt,endId:Kt,sessionId:Kt,dataUrl:J0,mimeType:ho,fileSize:Ee,width:Gh,height:Gh,createdAt:Ee,isSynced:i=>i===void 0||wn(i)};function Vt(i){throw new eo(`This backup is damaged (${i}).`)}function ju(i,o,s){yi(i)||Vt(`${s} is not a record`);for(const[c,f]of Object.entries(o))f(i[c])||Vt(`${s}.${c} is missing or invalid`);return i}function to(i,o,s){Array.isArray(i)||Vt(`${s} is missing`);const c=new Set;return i.map((f,h)=>{const m=ju(f,o,`${s}[${h}]`);return c.has(m.id)&&Vt(`${s}[${h}].id is a duplicate`),c.add(m.id),m})}function gv(i){yi(i)||Vt("data is missing");const o=i.user===null||i.user===void 0?null:ju(i.user,sv,"user"),s=to(i.sessions,fv,"sessions"),c=to(i.ends,pv,"ends"),f=to(i.arrows,hv,"arrows");f.forEach((v,y)=>{v.dart&&v.dart.segment*v.dart.multiplier!==v.score&&Vt(`arrows[${y}].score does not match its dart`)}),(!Number.isInteger(i.seq)||i.seq<1)&&Vt("seq is missing or invalid");const h=new Set(s.map(v=>v.id));c.forEach((v,y)=>{h.has(v.session_id)||Vt(`ends[${y}] refers to a missing session`)});const m=new Set(c.map(v=>v.id));return f.forEach((v,y)=>{m.has(v.end_id)||Vt(`arrows[${y}] refers to a missing end`)}),{user:o,sessions:s,ends:c,arrows:f,seq:i.seq}}function bv(i){const o=G0;let s;try{s=JSON.parse(i)}catch{throw new eo("This file is not valid JSON.")}if(!yi(s)||s.format!==o)throw new eo("This file is not a Darts backup.");const{version:c}=s;if((typeof c!="number"||!Number.isInteger(c)||c<1)&&Vt("version is missing or invalid"),c>X0)throw new eo("This backup was made by a newer version of the app. Update the app and try again.");const f=gv(s.data),h=s.profilePicture===null||s.profilePicture===void 0?null:ju(s.profilePicture,xv,"profilePicture"),m=s.endPictures===void 0?[]:to(s.endPictures,mv,"endPictures");return{format:o,version:c,exportedAt:String(s.exportedAt??""),data:f,profilePicture:h,endPictures:m}}function yv(i){return new Promise((o,s)=>{const c=new FileReader;c.onload=()=>o(String(c.result)),c.onerror=()=>s(c.error),c.readAsDataURL(i)})}async function vv(i){return(await fetch(i)).blob()}async function Qh(i){const{blob:o,...s}=i;return{...s,dataUrl:await yv(o)}}async function Vh(i){const{dataUrl:o,...s}=i;return{...s,blob:await vv(o)}}async function wv(){const[i,o,s]=await Promise.all([Rl().exportData(),tb(),ab()]);return{format:G0,version:X0,exportedAt:new Date().toISOString(),data:i,profilePicture:o?await Qh(o):null,endPictures:await Promise.all(s.map(Qh))}}async function Sv(){const i=await wv(),o=new Blob([JSON.stringify(i)],{type:"application/json"}),s=URL.createObjectURL(o),c=document.createElement("a");c.href=s,c.download=`${uo.backupFilePrefix}-${i.exportedAt.slice(0,10)}.json`,document.body.appendChild(c),c.click(),document.body.removeChild(c),setTimeout(()=>URL.revokeObjectURL(s),1e4)}async function zv(i){let o,s;try{o=i.profilePicture?await Vh(i.profilePicture):null,s=(await Promise.all(i.endPictures.map(Vh))).map(c=>({...c,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await Rl().replaceData(i.data,[{kind:"attachment",key:"profilePicture",value:o}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await eb(s)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const Ev=u.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,jv=u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,kv=u.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,Tv=u.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,Zh=u.button`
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
`,Av=u.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${i=>i.$error?"#dc2626":"#047857"};
`;function P0(){const i=w.useRef(null),[o,s]=w.useState(!1),[c,f]=w.useState(null),h=async()=>{s(!0),f(null);try{await Sv(),f({message:"Backup file downloaded.",error:!1})}catch{f({message:"Export failed.",error:!0})}finally{s(!1)}},m=async v=>{f(null);let y;try{y=bv(await v.text())}catch(b){f({message:b instanceof Error?b.message:"Invalid file.",error:!0});return}const x=y.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${x} session${x===1?"":"s"})? Data not in the backup will be lost.`)){s(!0);try{await zv(y),window.location.reload()}catch(b){f({message:b instanceof Error?b.message:"Import failed.",error:!0}),s(!1)}}};return d.jsxs(Ev,{"data-testid":"local-data-section",children:[d.jsx(jv,{children:"Your data"}),d.jsx(kv,{children:q0}),d.jsxs(Tv,{children:[d.jsx(Zh,{type:"button",onClick:h,disabled:o,"data-testid":"export-data-button",children:"Export data"}),d.jsx(Zh,{type:"button",onClick:()=>i.current?.click(),disabled:o,"data-testid":"import-data-button",children:"Import data"}),d.jsx("input",{ref:i,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:v=>{const y=v.target.files?.[0];v.target.value="",y&&m(y)}})]}),c&&d.jsx(Av,{$error:c.error,role:"status",children:c.message})]})}const Rv=u.div`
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
`,Mv=u.div`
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
`,Dv=u.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,Cv=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,Ov=u.button`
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
`,Nv=u.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,$v=u.div`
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
`,Bc=u.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`,Uv=u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`,_v=u.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,Bv=u.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,Lv=u.input`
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
`,Hv=u.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,Yv=u.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,qv=u.div`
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
`,Kh=u.button`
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
`,Gv=u.div`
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
`,Xv=u.div`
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
`,Lc=u.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,Hc=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,ku=u.button`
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
`,Tu=u.div`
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
`,Qv=({selectedBowType:i,availableBowTypes:o,onSelect:s,"data-testid":c})=>{const[f,h]=w.useState(!1),m=o.find(v=>v.type===i);return d.jsxs("div",{"data-testid":c,children:[d.jsxs(ku,{type:"button",onClick:()=>h(!0),"aria-label":`Current bow type: ${m?.displayName}. Click to change bow type.`,title:`Current: ${m?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[d.jsx(vu,{iconPath:m?.iconPath||Xt("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${m?.displayName} bow`,size:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:m?.displayName}),d.jsx(Tu,{"aria-hidden":"true"})]}),d.jsx($0,{isOpen:f,selectedBowType:i,availableBowTypes:o,onSelect:s,onClose:()=>h(!1)})]})},Vv=({selectedDistance:i,availableDistances:o,onSelect:s,"data-testid":c})=>{const[f,h]=w.useState(!1),m=i?.label||"Select Distance";return d.jsxs("div",{"data-testid":c,children:[d.jsxs(ku,{type:"button",onClick:()=>h(!0),"aria-label":`Current distance: ${m}. Click to change distance.`,title:`Current: ${m}`,"data-testid":"distance-selector-button",children:[m,d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:m}),d.jsx(Tu,{"aria-hidden":"true"})]}),d.jsx(Y0,{isOpen:f,selectedDistance:i,availableDistances:o,onSelect:s,onClose:()=>h(!1)})]})},Zv=({selectedTargetSize:i,availableTargetSizes:o,onSelect:s,"data-testid":c})=>{const[f,h]=w.useState(!1),m=o.find(v=>v.size===i);return d.jsxs("div",{"data-testid":c,children:[d.jsxs(ku,{type:"button",onClick:()=>h(!0),"aria-label":`Current target size: ${m?.displayName}. Click to change target size.`,title:`Current: ${m?.displayName} target`,"data-testid":"target-size-selector-button",children:[d.jsx(wu,{size:i,iconSize:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:m?.displayName}),d.jsx(Tu,{"aria-hidden":"true"})]}),d.jsx(_0,{isOpen:f,selectedTargetSize:i,availableTargetSizes:o,onSelect:s,onClose:()=>h(!1)})]})};w.memo(({isOpen:i,onClose:o,triggerElementRef:s})=>{const c=w.useRef(null),f=w.useRef(null),h=w.useRef(null),m=w.useRef(null),{profile:v,saveProfile:y,validationErrors:x,validateDisplayName:b}=bu(),{availableBowTypes:E,selectedBowType:z}=N0(),{availableDistances:T,selectedDistance:A}=H0(),{availableTargetSizes:U,selectedTargetSize:D}=U0(),[_,O]=w.useState({displayName:"",defaultBowType:z,defaultDistance:A,defaultTargetSize:D}),[B,X]=w.useState(!1),[Q,q]=w.useState(!1),[V,ae]=w.useState(null);w.useEffect(()=>{i&&requestAnimationFrame(()=>{O({displayName:v?.displayName||"",defaultBowType:z,defaultDistance:A||T[0]||{value:18,label:"18m"},defaultTargetSize:D}),q(!1),ae(null)})},[i,v,z,A,D,T]),w.useEffect(()=>{if(_.displayName.length>pi)ae(`Display name must be no more than ${pi} characters`);else{const $=b(_.displayName);ae($)}},[_.displayName,b]),w.useEffect(()=>{!i&&s?.current&&s.current.focus()},[i,s]),w.useEffect(()=>{if(!i)return;const $={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=$.overflow,document.body.style.position=$.position,document.body.style.width=$.width}},[i]),w.useEffect(()=>{if(!i)return;const $=c.current?.querySelector("[data-modal-body]");if(!$)return;let G;const K=()=>{if(document.activeElement instanceof HTMLElement){const re=document.activeElement.tagName.toLowerCase();(re==="input"||re==="textarea")&&(clearTimeout(G),G=setTimeout(()=>{document.activeElement.blur()},100))}};return $.addEventListener("scroll",K,{passive:!0}),()=>{$.removeEventListener("scroll",K),clearTimeout(G)}},[i]),w.useEffect(()=>{if(!i)return;const $=K=>{if(K.key==="Escape"){o();return}if(K.key==="Tab"){const re=c.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(re&&re.length>0){const he=re[0],Oe=re[re.length-1];K.shiftKey&&document.activeElement===he?(K.preventDefault(),Oe.focus()):!K.shiftKey&&document.activeElement===Oe&&(K.preventDefault(),he.focus())}}},G=K=>{c.current&&!c.current.contains(K.target)&&o()};return document.addEventListener("keydown",$),document.addEventListener("mousedown",G),()=>{document.removeEventListener("keydown",$),document.removeEventListener("mousedown",G)}},[i,o]),w.useEffect(()=>{i&&m.current&&requestAnimationFrame(()=>{m.current?.focus()})},[i]);const ee=w.useCallback(($,G)=>{O(K=>{const re={...K,[$]:G};return q(!0),re})},[]),F=async $=>{$.preventDefault(),X(!0);try{await y(_)&&(q(!1),o(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{X(!1)}},le=()=>{o()},te=V||x.displayName,He=_.displayName.length>pi,Ye=Q&&!B&&!He;return i?d.jsx(Rv,{$isOpen:i,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:d.jsxs(Mv,{ref:c,"data-testid":"profile-modal",children:[d.jsxs(Dv,{children:[d.jsx(Cv,{id:"profile-modal-title",children:"Edit Profile"}),d.jsx(Ov,{ref:m,onClick:o,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),d.jsxs(Nv,{onSubmit:F,children:[d.jsxs($v,{"data-modal-body":!0,children:[d.jsx(Bc,{children:d.jsx(Fy,{})}),d.jsx(Bc,{children:d.jsxs(_v,{children:[d.jsx(Bv,{htmlFor:"displayName",children:"Name"}),d.jsx(Lv,{ref:f,id:"displayName",type:"text",value:_.displayName,onChange:$=>ee("displayName",$.target.value),placeholder:"Enter your name",maxLength:pi+10,$hasError:!!te,"aria-describedby":te?"displayName-error":void 0}),te&&d.jsxs(Hv,{id:"displayName-error",role:"alert",children:[d.jsx(Yv,{children:"⚠"}),te]})]})}),d.jsxs(Bc,{children:[d.jsx(Uv,{children:"Archery Preferences"}),d.jsxs(Xv,{children:[d.jsxs(Hc,{children:[d.jsx(Qv,{selectedBowType:_.defaultBowType,availableBowTypes:E,onSelect:$=>ee("defaultBowType",$),"data-testid":"profile-bow-type-selector"}),d.jsx(Lc,{children:"Bow Type"})]}),d.jsxs(Hc,{children:[d.jsx(Vv,{selectedDistance:_.defaultDistance,availableDistances:T,onSelect:$=>ee("defaultDistance",$),"data-testid":"profile-distance-selector"}),d.jsx(Lc,{children:"Distance"})]}),d.jsxs(Hc,{children:[d.jsx(Zv,{selectedTargetSize:_.defaultTargetSize,availableTargetSizes:U,onSelect:$=>ee("defaultTargetSize",$),"data-testid":"profile-target-size-selector"}),d.jsx(Lc,{children:"Target Size"})]})]})]}),d.jsx(P0,{})]}),d.jsxs(qv,{"data-testid":"profile-modal-footer",children:[d.jsx(Kh,{ref:h,type:"submit",$variant:"primary",disabled:!Ye,"aria-label":"Save",title:"Save",children:B?d.jsx(Gv,{}):d.jsx("span",{style:{color:"#10b981"},children:"✓"})}),d.jsxs(Kh,{type:"button",$variant:"secondary",onClick:le,disabled:B,"aria-label":"Cancel",title:"Cancel",children:[d.jsx("span",{style:{color:"#ef4444"},children:"✕"}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});u.div`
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
`;const Kv=u.div`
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
`,Jv=u.svg`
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
`,Pv=u.circle`
  stroke: ${i=>i.$isMiss?"#9ca3af":i.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${i=>i.$isMiss?"#6b7280":i.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${i=>i.$isMiss?.7:.9};
`,Wv=u.text`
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
`,Fv=u.circle`
  fill: none;
  stroke: ${ao.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,Iv=({size:i,arrows:o,width:s=300,height:c=300,showNumbers:f=!0,showArrowScores:h=!0,expansionFactor:m=1.5,centroid:v=null,"data-testid":y})=>{const x=Wr[i],b=s*m,E=c*m,z=b/2,T=E/2,A=s/x.totalDiameter,U=[...x.rings].sort((D,_)=>_.outerRadius-D.outerRadius);return d.jsx(Kv,{"data-testid":y,children:d.jsxs(Jv,{width:b,height:E,viewBox:`0 0 ${b} ${E}`,children:[d.jsx("circle",{cx:z,cy:T,r:x.totalDiameter/2*A,fill:"#ffffff"}),U.map(D=>d.jsx("g",{children:d.jsx("circle",{cx:z,cy:T,r:D.outerRadius*A,fill:D.color,stroke:ao.RING_LINE,strokeWidth:D.ring%2===1?2:1})},D.ring)),d.jsx(Fv,{cx:z,cy:T,r:x.xRingRadius*A}),f&&x.rings.map(D=>{const _=(D.innerRadius+D.outerRadius)/2*A,O=D.color===ao.WHITE?"#000000":"#ffffff",B=14;return d.jsxs("g",{children:[d.jsx(zl,{x:z,y:T-_,fontSize:B,fill:O,children:D.score}),d.jsx(zl,{x:z,y:T+_,fontSize:B,fill:O,children:D.score}),d.jsx(zl,{x:z-_,y:T,fontSize:B,fill:O,children:D.score}),d.jsx(zl,{x:z+_,y:T,fontSize:B,fill:O,children:D.score})]},`text-${D.ring}`)}),d.jsx(zl,{x:z,y:T,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),o.map(D=>{const _=kh(D.x,D.y,s,c,i),O=_.x+(b-s)/2,B=_.y+(E-c)/2;return d.jsxs("g",{"data-arrow":"true",children:[d.jsx(Pv,{cx:O,cy:B,r:6,$isX:D.isX,$isMiss:D.isMiss,"data-arrow":"true"}),h&&d.jsx(Wv,{x:O,y:B,$isMiss:D.isMiss,children:D.isMiss?"M":D.isX?"X":D.score})]},D.id)}),v&&(()=>{const D=kh(v.x,v.y,s,c,i),_=D.x+(b-s)/2,O=D.y+(E-c)/2;return d.jsxs("g",{"data-testid":"group-centre-marker",pointerEvents:"none",opacity:.75,children:[d.jsx("line",{x1:_-12,y1:O,x2:_+12,y2:O,stroke:"#111827",strokeWidth:2}),d.jsx("line",{x1:_,y1:O-12,x2:_,y2:O+12,stroke:"#111827",strokeWidth:2}),d.jsx("circle",{cx:_,cy:O,r:5,fill:"none",stroke:"#ffffff",strokeWidth:2})]})})()]})})};u.div`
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
`;class e2{constructor(){At(this,"listeners",new Set);At(this,"_isOnline",cu);At(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});At(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(o){return this.listeners.add(o),()=>{this.listeners.delete(o)}}notifyListeners(o){this.listeners.forEach(s=>{try{s(o)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const vn=new e2;function t2(){const[i,o]=ma.useState(vn.isOnline);return ma.useEffect(()=>vn.addListener(o),[]),i}function a2(i,o){return o?i.sessionToken&&i.sessionToken!==o?{action:"drop",reason:"token-mismatch"}:!i.sessionToken&&i.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:i.sessionToken??o}:{action:"defer"}}function n2(i){return{"Content-Type":"application/json","X-Session-Token":i}}const Jh=5,i2=1e3,l2=6e4;class r2{constructor(){At(this,"listeners",new Set);At(this,"isSyncing",!1);At(this,"pendingCount",0);At(this,"lastSyncTime");At(this,"lastError");At(this,"syncIntervalId");At(this,"handleNetworkChange",o=>{o&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});vn.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{vn.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const o=await Tc();this.pendingCount=o.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(o){return this.listeners.add(o),o(this.getStatus()),()=>{this.listeners.delete(o)}}notifyListeners(){const o=this.getStatus();this.listeners.forEach(s=>{try{s(o)}catch{}})}async syncAll(){if(!this.isSyncing&&vn.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const o=await Tc();if(o.length===0)return;const s=o.sort((c,f)=>c.timestamp-f.timestamp);for(const c of s)await this.syncItem(c);this.lastSyncTime=Date.now()}catch(o){this.lastError=o instanceof Error?o.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(o){const s=nb(o);try{const c=await Qa(),f=a2(s,c);if(f.action==="defer")return;if(f.action==="drop"){await yl(s.id);return}if(s.type==="upload-picture")await this.syncPictureUpload(s,f.token);else{const h=await fetch(s.endpoint,{method:s.method,headers:n2(f.token),body:JSON.stringify(s.data)});if(!h.ok){if(h.status===401||h.status===403){const m=await h.json().catch(()=>({}));if(m.code!=="ORIGIN_NOT_ALLOWED"&&(m.code==="SESSION_NOT_FOUND"||m.error?.includes("expired")||m.error?.includes("invalid"))){await yl(s.id);return}}throw new Error(`HTTP ${h.status}: ${h.statusText}`)}await yl(s.id)}}catch(c){if(s.retryCount+=1,s.lastError=c instanceof Error?c.message:"Unknown error",s.retryCount>=Jh)await Th(s);else{const f=Math.min(i2*Math.pow(2,s.retryCount),l2);await Th(s),await new Promise(h=>setTimeout(h,f))}}}async syncPictureUpload(o,s){try{const c=o.data,{pictureId:f,sessionId:h,endId:m}=c,v=await ib(f);if(!v)throw new Error(`Picture ${f} not found in offline storage`);if(!v.blob)throw new Error(`Picture ${f} has no blob data`);const y=new FormData,x=new File([v.blob],`picture_${f}.jpg`,{type:v.mimeType});y.append("endPicture",x);const b=await fetch(o.endpoint,{method:"POST",headers:{"X-Session-Token":s},body:y});if(!b.ok){const z=await b.text();throw new Error(`HTTP ${b.status}: ${b.statusText} - ${z}`)}const E=await b.json();await lb(f),await yl(o.id)}catch(c){throw c}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const o=await Tc();for(const s of o)s.retryCount>=Jh&&await yl(s.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const Ic=new r2;function o2(){const[i,o]=ma.useState(Ic.getStatus());return ma.useEffect(()=>Ic.addListener(o),[]),i}function s2(){return Ic.triggerSync()}u.div`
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
`;const Ae="(orientation: landscape) and (max-height: 500px)",W0=ru`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
`,c2=ru`
  @media ${Ae} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`,F0=i=>ru`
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
`,u2=F0(Ae),I0=uo.localNoteDismissedKey,xi="--local-note-space",d2=8,f2=u.div`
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
`,p2=u.button`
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
`;function h2(){try{return localStorage.getItem(I0)==="1"}catch{return!1}}function x2(){const[i,o]=w.useState(h2),s=w.useRef(null);if(w.useLayoutEffect(()=>{const f=s.current;if(!f)return;const h=document.documentElement,m=()=>{const y=window.innerHeight-f.getBoundingClientRect().top+d2;h.style.setProperty(xi,`${Math.max(0,Math.ceil(y))}px`)};m(),window.addEventListener("resize",m);const v=typeof ResizeObserver>"u"?null:new ResizeObserver(m);return v?.observe(f),()=>{window.removeEventListener("resize",m),v?.disconnect(),h.style.removeProperty(xi)}},[i]),i)return null;const c=()=>{try{localStorage.setItem(I0,"1")}catch{}o(!0)};return d.jsxs(f2,{ref:s,role:"note","data-testid":"local-mode-note",children:[d.jsx("span",{children:q0}),d.jsx(p2,{type:"button",onClick:c,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const m2=u.button`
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
`,g2=u.div`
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
`,b2=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({currentEnd:i,onSelect:o,fixedDistance:s,className:c,"data-testid":f})=>{const{selectedDistance:h,availableDistances:m,selectDistance:v}=H0(i,o,s),[y,x]=w.useState(!1),b=()=>{x(!0)},E=()=>{x(!1)},z=async T=>{await v(T)};return d.jsxs(b2,{className:c,"data-testid":f,children:[d.jsxs(m2,{onClick:b,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${h.label}. Click to change distance.`,title:`Current: ${h.label}`,"data-testid":"distance-selector-button",children:[h.label,d.jsx(g2,{"aria-hidden":"true"})]}),d.jsx(Y0,{isOpen:y,selectedDistance:h,availableDistances:m,onSelect:z,onClose:E})]})});function Ph(){return!cu}const y2=(i,o)=>{const[s,c]=w.useState([]),[f,h]=w.useState(!1),[m,v]=w.useState(null),y=w.useRef(new Set),x=w.useCallback(async()=>{if(!(!i||!o)){h(!0),v(null);try{const T=(await rb(o)).map(U=>{const D=URL.createObjectURL(U.blob);return y.current.add(D),{id:U.id,endId:U.endId,mimeType:U.mimeType,fileSize:U.fileSize,width:U.width||0,height:U.height||0,url:D,createdAt:U.createdAt,updatedAt:U.createdAt}});c(T);const A=Ph()}catch(z){const T=z instanceof Error?z.message:"Failed to fetch end pictures";v(T)}finally{h(!1)}}},[i,o]),b=w.useCallback(async z=>{if(!i||!o)return v("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(z.type.toLowerCase())){const A=`Invalid file type: ${z.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return v(A),!1}try{const A=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let U,D;try{const Q=await createImageBitmap(z);U=Q.width,D=Q.height,Q.close()}catch{}const _={id:A,endId:o,sessionId:i,blob:z,mimeType:z.type,fileSize:z.size,width:U,height:D,createdAt:Date.now(),isSynced:!1};await sb(_);const O=URL.createObjectURL(z);y.current.add(O);const B={id:A,endId:o,mimeType:z.type,fileSize:z.size,width:U||0,height:D||0,url:O,createdAt:_.createdAt,updatedAt:_.createdAt};c(Q=>[...Q,B]);const X=Ph();return!0}catch(A){const U=A instanceof Error?A.message:"Upload failed";return v(U),!1}},[i,o]),E=w.useCallback(async z=>{const T=await Qa();if(!T||!i||!o)return v("Missing authentication or session/end information"),!1;try{const U=await(await fetch(`${ob}/sessions/${i}/ends/${o}/pictures/${z}`,{method:"DELETE",headers:{"X-Session-Token":T}})).json();if(!U.success)throw new Error(U.error||"Failed to delete picture");return c(D=>{const _=D.find(O=>O.id===z);return _&&_.url.startsWith("blob:")&&(URL.revokeObjectURL(_.url),y.current.delete(_.url)),D.filter(O=>O.id!==z)}),!0}catch(A){const U=A instanceof Error?A.message:"Delete failed";return v(U),!1}},[i,o]);return w.useEffect(()=>{x()},[x]),w.useEffect(()=>{const z=y.current;return()=>{z.forEach(T=>{T.startsWith("blob:")&&URL.revokeObjectURL(T)}),z.clear()}},[]),{pictures:s,isLoading:f,error:m,uploadEndPicture:b,deleteEndPicture:E,refetch:x}},ex=({src:i,alt:o,className:s,style:c,onLoad:f,"data-testid":h})=>/^(blob|data):/.test(i)?d.jsx("img",{src:i,alt:o,className:s,style:c,onLoad:f,draggable:!1,"data-testid":h}):d.jsx(zu,{src:i,alt:o,className:s,style:c,onLoad:f,draggable:!1,"data-testid":h});function tx(i){return i.flatMap(o=>o.photos)}function ax(i,o){const s=i.findIndex(c=>c.key===o);return s<0?null:s}function v2(i,o,s){return s<=0?0:Math.min(s-1,Math.max(0,i+o))}function w2(i,o){return`${i+1} / ${o}`}const Wh=50;function S2(i,o){const s=Math.abs(i),c=Math.abs(o);return s>=Wh&&s>2*c?i<0?"next":"previous":o>=2*Wh&&o>2*s?"close":null}function z2(i,o,s){return o<=0?-1:i<0?s?o-1:0:(i+(s?o-1:1))%o}function nx(i){const{width:o,height:s}=i;return!o||!s||o<=0||s<=0?null:o/s}const E2=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: flex-start;
  min-width: 0;
`,j2=u.button`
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
`,k2=u(ex)`
  display: block;
  height: 100%;
  width: auto;
  min-width: calc(var(--photo-h, 140px) / 2);
  max-width: min(100%, calc(var(--photo-h, 140px) * 2));
  object-fit: cover;
`,eu=({photos:i,onOpen:o,testId:s,className:c})=>i.length===0?null:d.jsx(E2,{className:c,"data-testid":"photo-strip",children:i.map(f=>{const h=nx(f);return d.jsx(j2,{type:"button",onClick:m=>{m.currentTarget.focus(),o(f)},"aria-label":`View ${f.alt}`,title:"View full size","data-testid":s,children:d.jsx(k2,{src:f.url,alt:f.alt,style:h?{aspectRatio:`auto ${h}`}:void 0})},f.key)})}),T2=u.div`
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
`,A2=u.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 16px;
`,R2=u.h2`
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
`,M2=u.span`
  flex: none;
  font-size: 14px;
  color: #d1d5db;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,ix=u.button`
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
`,D2=u.div`
  position: relative;
  flex: 1 1 0;
  min-height: 0;
  touch-action: ${i=>i.$zoomed?"auto":"pinch-zoom"};
`,C2=u.div`
  position: absolute;
  inset: 4px 8px 8px;
  display: grid;
  place-items: center;
  container-type: size;
`,O2=u(ex)`
  display: block;
  max-width: 100cqw;
  max-height: 100cqh;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
`;function N2(i){if(i)return{width:`min(100cqw, ${100*i}cqh)`,height:"auto",aspectRatio:String(i)}}const Fh=u(ix)`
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
`,io=()=>(window.visualViewport?.scale??1)>1.01;function $2(){const[i,o]=w.useState(io);return w.useEffect(()=>{const s=window.visualViewport;if(!s)return;const c=()=>o(io());return s.addEventListener("resize",c),()=>s.removeEventListener("resize",c)},[]),i}const U2='button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';let El=null;const Ih="photoViewer";function _2(i){const o=w.useId(),s=w.useRef(i);w.useEffect(()=>{s.current=i}),w.useEffect(()=>{El!==null&&(clearTimeout(El),El=null);const c=()=>window.history.state?.[Ih]===o;c()||window.history.pushState({...window.history.state,[Ih]:o},"");let f=!1;const h=()=>{c()||(f=!0,s.current())};return window.addEventListener("popstate",h),()=>{window.removeEventListener("popstate",h),!f&&(El=setTimeout(()=>{El=null,c()&&window.history.back()},0))}},[o])}const lx=({photos:i,index:o,onIndexChange:s,onClose:c})=>{const f=w.useId(),h=w.useRef(null),m=w.useRef(null),v=w.useRef(null),y=w.useRef(null),x=w.useRef(new Set),b=w.useRef(!1),[E,z]=w.useState({}),T=$2(),A=i.length,U=i[Math.min(Math.max(o,0),A-1)],D=w.useCallback(q=>{const V=v2(o,q,A);V!==o&&s(V)},[o,A,s]);if(_2(c),w.useEffect(()=>{const q=document.activeElement instanceof HTMLElement?document.activeElement:null;h.current?.focus();const V=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=V,q?.isConnected&&q.focus()}},[]),w.useEffect(()=>{const q=h.current;q&&!q.contains(document.activeElement)&&q.focus()},[o]),w.useEffect(()=>{const q=V=>{if(V.key==="Escape")V.preventDefault(),V.stopPropagation(),c();else if(V.key==="ArrowRight")V.preventDefault(),D(1);else if(V.key==="ArrowLeft")V.preventDefault(),D(-1);else if(V.key==="Tab"&&h.current){const ae=Array.from(h.current.querySelectorAll(U2)).filter(le=>le.getClientRects().length>0),ee=ae.indexOf(document.activeElement),F=z2(ee,ae.length,V.shiftKey);V.preventDefault(),ae[F]?.focus()}};return document.addEventListener("keydown",q,!0),()=>document.removeEventListener("keydown",q,!0)},[D,c]),!U)return null;const _=E[U.key]??nx(U)??null,O=q=>{if(b.current){b.current=!1;return}const V=q.target;(V===h.current||V===m.current||V===v.current)&&c()},B=q=>{b.current=!1,q.pointerType!=="mouse"&&(x.current.add(q.pointerId),y.current=x.current.size>1||io()?null:{x:q.clientX,y:q.clientY,id:q.pointerId})},X=q=>{x.current.delete(q.pointerId),y.current?.id===q.pointerId&&(y.current=null)},Q=q=>{x.current.delete(q.pointerId);const V=y.current;if(y.current=null,!V||V.id!==q.pointerId||io())return;const ae=S2(q.clientX-V.x,q.clientY-V.y);ae&&(b.current=!0,setTimeout(()=>{ae==="close"?c():D(ae==="next"?1:-1)},0))};return G1.createPortal(d.jsxs(T2,{ref:h,role:"dialog","aria-modal":"true","aria-labelledby":f,tabIndex:-1,onClick:O,"data-testid":"photo-viewer",children:[d.jsxs(A2,{children:[d.jsx(R2,{id:f,"data-testid":"photo-viewer-caption",children:U.caption}),A>1&&d.jsx(M2,{"data-testid":"photo-viewer-counter",children:w2(o,A)}),d.jsx(ix,{type:"button",onClick:c,"aria-label":"Close",title:"Close (Esc)","data-testid":"photo-viewer-close",children:"×"})]}),d.jsxs(D2,{ref:m,$zoomed:T,onPointerDown:B,onPointerUp:Q,onPointerCancel:X,children:[d.jsx(C2,{ref:v,"data-testid":"photo-viewer-stage",children:d.jsx(O2,{src:U.url,alt:U.alt,style:N2(_),onLoad:q=>{const V=q.currentTarget;if(!V.naturalWidth||!V.naturalHeight)return;const ae=V.naturalWidth/V.naturalHeight;z(ee=>ee[U.key]===ae?ee:{...ee,[U.key]:ae})},"data-testid":"photo-viewer-image"},U.key)}),A>1&&d.jsxs(d.Fragment,{children:[d.jsx(Fh,{type:"button",$side:"left",onClick:()=>D(-1),disabled:o<=0,"aria-label":"Previous photo",title:"Previous (←)","data-testid":"photo-viewer-prev",children:"‹"}),d.jsx(Fh,{type:"button",$side:"right",onClick:()=>D(1),disabled:o>=A-1,"aria-label":"Next photo",title:"Next (→)","data-testid":"photo-viewer-next",children:"›"})]})]})]}),document.body)};function B2(i){return`End ${i.endNumber} · ${i.endTotal} point${i.endTotal===1?"":"s"}`}const L2="Other photo";function H2(i,o){const s=[...i].sort((y,x)=>y.endNumber-x.endNumber),c=new Map(s.map(y=>[y.id,y])),f=new Map(s.map(y=>[y.endNumber,y])),h=new Map,m=[],v=[...o].sort((y,x)=>(y.createdAt??0)-(x.createdAt??0));for(const y of v){const x=c.get(y.endId)??(y.endNumber>0?f.get(y.endNumber):void 0);if(!x){m.push({key:y.id,url:y.url,alt:"Session picture",caption:L2,width:y.width||void 0,height:y.height||void 0});continue}h.set(x,[...h.get(x)??[],{key:y.id,url:y.url,alt:`End ${x.endNumber} picture`,caption:B2(x),width:y.width||void 0,height:y.height||void 0}])}return{ends:s.map(y=>({end:y,photos:h.get(y)??[]})),others:m}}const Y2=u.div`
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
`,q2=u.ol`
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
`,rx=u.li`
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
`,G2=u.button`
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
`,e0=u.span`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
`,X2=u(rx)`
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`,Q2=u.span`
  display: block;
  width: var(--end-size);
  height: var(--end-size);
`,V2=u.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,Z2=({ends:i,pictures:o,onSelectEnd:s,className:c})=>{const{ends:f,others:h}=w.useMemo(()=>H2(i,o),[i,o]),m=w.useMemo(()=>tx([...f,{photos:h}]),[f,h]),[v,y]=w.useState(null),x=b=>y(ax(m,b));return v!==null&&m.length===0&&y(null),d.jsxs(Y2,{className:c,"data-testid":"summary-ends",children:[f.length===0?d.jsx(V2,{children:"No ends in this session."}):d.jsxs(q2,{children:[f.map(({end:b,photos:E})=>d.jsxs(rx,{"data-testid":"summary-end","data-end-number":b.endNumber,children:[d.jsxs(G2,{type:"button",onClick:()=>s(b),title:"Show this end","aria-label":`End ${b.endNumber} - ${b.endTotal} points: show this end`,children:[d.jsxs(e0,{"data-testid":"summary-end-label",children:["End ",b.endNumber," - ",b.endTotal," points"]}),d.jsx(Q2,{"data-testid":"summary-end-target",children:d.jsx(Iv,{size:b.targetSize||"122cm",arrows:b.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})})]}),d.jsx(eu,{photos:E,onOpen:z=>x(z.key),testId:"end-photo"})]},b.id)),h.length>0&&d.jsxs(X2,{"data-testid":"summary-other-photos",children:[d.jsx(e0,{children:"Other photos"}),d.jsx(eu,{photos:h,onOpen:b=>x(b.key),testId:"other-photo"})]})]}),v!==null&&m.length>0&&d.jsx(lx,{photos:m,index:Math.min(v,m.length-1),onIndexChange:y,onClose:()=>y(null)})]})},ox=({title:i,subtitle:o,showSpinner:s=!1})=>d.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[s&&d.jsxs(d.Fragment,{children:[d.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),d.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),d.jsxs("div",{style:{textAlign:"center"},children:[d.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:i}),o&&d.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:o})]})]}),K2=u.div`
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
`,J2=u.div`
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
`;const tu=`${Ae}, (orientation: landscape) and (min-aspect-ratio: 6/5)`;u(K2)`
  ${W0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${xi}, 0px));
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
  @media ${tu} {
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
`;u(J2)`
  flex: none;
  grid-area: header;
  position: relative;

  @media ${Ae} {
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

  @media ${Ae} {
    top: 8px;
    right: 12px;
  }
`;u.div`
  ${F0(tu)}

  @media ${tu} {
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
    max(8px, env(safe-area-inset-bottom, 0px), var(${xi}, 0px));
  overflow-y: auto;
  background: #f8f9fa;
`;u(Z2)`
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
`;const P2=ou`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,W2=ou`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,F2=u.div`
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
  animation: ${i=>i.$isExiting?W2:P2} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,I2=u.span`
  font-size: 16px;
  color: white;
`,ew=({message:i,isVisible:o,onClose:s,duration:c=1e3})=>{const[f,h]=w.useState(!1);return w.useEffect(()=>{if(o){h(!1);const m=setTimeout(()=>{h(!0),setTimeout(s,300)},c);return()=>clearTimeout(m)}},[o,c,s]),o?d.jsxs(F2,{$isVisible:o,$isExiting:f,"data-testid":"toast-notification",children:[d.jsx(I2,{children:"✓"}),i]}):null};function tw(){const i=t2(),o=o2(),[s,c]=ma.useState(!1);ma.useEffect(()=>{if(o.pendingCount>0||o.isSyncing)c(!0);else{const h=setTimeout(()=>c(!1),3e3);return()=>clearTimeout(h)}},[o.pendingCount,o.isSyncing]);const f=()=>{s2()};return i&&!s?null:d.jsxs("div",{className:"offline-indicator",children:[!i&&d.jsxs("div",{className:"network-status offline",children:[d.jsx("span",{className:"status-icon",children:"⚠️"}),d.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),s&&d.jsxs("div",{className:`sync-status ${o.isSyncing?"syncing":o.lastError?"error":"pending"}`,children:[o.isSyncing&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon spinning",children:"🔄"}),d.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!o.isSyncing&&o.pendingCount>0&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon",children:"📤"}),d.jsxs("span",{className:"sync-text",children:[o.pendingCount," item",o.pendingCount!==1?"s":""," pending sync"]}),i&&d.jsx("button",{className:"retry-button",onClick:f,"aria-label":"Retry sync",children:"Retry"})]}),!o.isSyncing&&o.pendingCount===0&&o.lastSyncTime&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon",children:"✅"}),d.jsx("span",{className:"sync-text",children:"All data synced"})]}),o.lastError&&d.jsxs("span",{className:"sync-error",title:o.lastError,children:["Error: ",o.lastError]})]})]})}function t0(i){return i.url}function aw(){const[i,o]=w.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});w.useEffect(()=>{let f=!0;const h=async v=>{if(vn.isOnline)try{performance.mark("init-data-fetch-start");const[y,x]=await Promise.allSettled([Qt.getProfile(),Qt.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!f)return;if(y.status==="rejected"){const T=y.reason;if(T instanceof Error&&(T.message.includes("401")||T.message.includes("Unauthorized")||T.message.includes("Invalid session token")||T.message.toLowerCase().includes("invalid token"))){cb(),f&&o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const b=y.status==="fulfilled"&&y.value?{...y.value,createdAt:y.value.createdAt||Date.now(),updatedAt:y.value.updatedAt||Date.now()}:null,E=x.status==="fulfilled"&&x.value?x.value:null,z=E?t0(E):null;if(!f)return;o({isInitialized:!0,isLoading:!1,profile:b,profilePictureUrl:z,profilePictureMetadata:E,sessionToken:v}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),z&&v&&Pc(z,v).catch(T=>{})}catch{if(!f)return;o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:v})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const v=await Qa();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),f&&(o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:v}),vn.isOnline&&(v?h(v).catch(y=>{}):Qt.getProfile().then(async()=>{const y=await Qa();y&&f&&await h(y)}).catch(y=>{})))})(),()=>{f=!1}},[]);const s=w.useCallback(async()=>{try{const f=await Qt.getProfile();if(f){const h={...f,createdAt:f.createdAt||Date.now(),updatedAt:f.updatedAt||Date.now()};o(m=>({...m,profile:h}))}else o(h=>({...h,profile:null}))}catch{o(h=>({...h,profile:null}))}},[]),c=w.useCallback(async()=>{try{const f=await Qt.getProfilePictureMetadata();if(f){const h=t0(f);o(v=>({...v,profilePictureUrl:h,profilePictureMetadata:f}));const m=await Qa();m&&Pc(h,m).catch(v=>{})}else o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}catch{o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...i,refreshProfile:s,refreshProfilePicture:c}}function nw({children:i}){const o=aw();return d.jsx(O0.Provider,{value:o,children:i})}const ie={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},Au=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],_e=25,iw={segment:0,multiplier:0,score:0,isMiss:!0};function di(i,o){return{segment:i,multiplier:o,score:i*o,isMiss:!1}}function sx(i,o){return(Math.atan2(i,-o)*180/Math.PI+360)%360}function Ru(i,o){const s=Math.hypot(i,o);if(s<=ie.innerBull)return di(_e,2);if(s<=ie.outerBull)return di(_e,1);if(s>ie.doubleOuter)return iw;const c=Math.floor((sx(i,o)+9)%360/18)%20,f=Au[c];return s<ie.trebleInner?di(f,1):s<=ie.trebleOuter?di(f,3):s<ie.doubleInner?di(f,1):di(f,2)}function fa(i){return i.multiplier===0||i.segment===0?"Miss":i.segment===_e?i.multiplier===2?"Bull":"25":i.multiplier===3?`T${i.segment}`:i.multiplier===2?`D${i.segment}`:String(i.segment)}function cx(i){const o=Au.indexOf(i);if(o<0)throw new Error(`No segment ${i}`);return o*18}function lw(i){return i.segment===_e?i.multiplier===2?[0,ie.innerBull]:[ie.innerBull,ie.outerBull]:i.multiplier===3?[ie.trebleInner,ie.trebleOuter]:i.multiplier===2?[ie.doubleInner,ie.doubleOuter]:[ie.trebleOuter,ie.doubleInner]}function kl(i,o){const s=o*Math.PI/180;return{x:i*Math.sin(s),y:-i*Math.cos(s)}}function ux(i){if(i.segment===_e||i.segment===0)return{x:0,y:0};const[o,s]=lw(i);return kl((o+s)/2,cx(i.segment))}function rw(i,o,s){const c=Ru(i,o);if(c.segment===s.segment&&c.multiplier===s.multiplier)return{x:i,y:o};const f=Math.hypot(i,o),h=sx(i,o),m=.05,v=(T,A,U)=>Math.min(Math.max(T,A+m),U-m);if(s.multiplier===0||s.segment===0)return kl(ie.doubleOuter+1,h);if(s.segment===_e){const[T,A]=s.multiplier===2?[0,ie.innerBull]:[ie.innerBull,ie.outerBull];return kl(v(f,T,A),h)}const y=cx(s.segment),x=(h-y+540)%360-180,b=y+Math.min(Math.max(x,-8.5),8.5);if(s.multiplier===1){const T=v(f,ie.outerBull,ie.trebleInner),A=v(f,ie.trebleOuter,ie.doubleInner);return kl(Math.abs(T-f)<=Math.abs(A-f)?T:A,b)}const[E,z]=s.multiplier===3?[ie.trebleInner,ie.trebleOuter]:[ie.doubleInner,ie.doubleOuter];return kl(v(f,E,z),b)}const Gt={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},Mt=ie.radius;function jl(i,o){const s=o*Math.PI/180;return`${(i*Math.sin(s)).toFixed(4)} ${(-i*Math.cos(s)).toFixed(4)}`}function ow(i,o,s,c){return`M${jl(i,s)} L${jl(o,s)} A${o} ${o} 0 0 1 ${jl(o,c)} L${jl(i,c)} A${i} ${i} 0 0 0 ${jl(i,s)} Z`}function a0(i){const o=ie.doubleOuter+2.7,s=i*Math.PI/180;return{x:o*Math.sin(s),y:-o*Math.cos(s)}}const sw=[{r0:ie.outerBull,r1:ie.trebleInner,scoring:!1,name:"s"},{r0:ie.trebleInner,r1:ie.trebleOuter,scoring:!0,name:"t"},{r0:ie.trebleOuter,r1:ie.doubleInner,scoring:!1,name:"s"},{r0:ie.doubleInner,r1:ie.doubleOuter,scoring:!0,name:"d"}],cw=ma.memo(function(){return d.jsxs("g",{children:[d.jsx("circle",{r:Mt,fill:Gt.surround}),Au.map((o,s)=>{const c=s*18-9,f=s*18+9,h=s%2===0;return d.jsxs("g",{children:[sw.map(({r0:m,r1:v,scoring:y,name:x})=>d.jsx("path",{d:ow(m,v,c,f),fill:y?h?Gt.red:Gt.green:h?Gt.black:Gt.cream,stroke:Gt.wire,strokeWidth:.05},`${x}${m}`)),d.jsx("text",{x:a0(s*18).x,y:a0(s*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:o})]},o)}),d.jsx("circle",{r:ie.outerBull,fill:Gt.green,stroke:Gt.wire,strokeWidth:.05}),d.jsx("circle",{r:ie.innerBull,fill:Gt.red,stroke:Gt.wire,strokeWidth:.05})]})}),uw=({darts:i,aim:o,onThrow:s,dartsDimmed:c,disabled:f})=>{const h=w.useRef(null),m=w.useCallback(y=>{if(f||!s||!h.current)return;const x=h.current.getScreenCTM();if(!x)return;const b=new DOMPoint(y.clientX,y.clientY).matrixTransform(x.inverse());Math.abs(b.x)>Mt||Math.abs(b.y)>Mt||s(b.x,b.y)},[f,s]),v=w.useMemo(()=>o?ux(o):null,[o]);return d.jsx("svg",{ref:h,"data-testid":"dartboard","data-board-radius-cm":Mt,viewBox:`${-Mt} ${-Mt} ${2*Mt} ${2*Mt}`,onClick:m,style:{touchAction:"manipulation",display:"block",width:"100%",height:"100%",minWidth:0,minHeight:0},role:"img","aria-label":"Dartboard",children:d.jsxs("g",{style:{cursor:f?"default":"crosshair"},children:[d.jsx("rect",{x:-Mt,y:-Mt,width:2*Mt,height:2*Mt,fill:"transparent"}),d.jsx(cw,{}),v&&o&&d.jsxs("g",{"data-testid":"aim-marker","aria-label":`Aiming at ${fa(o)}`,children:[d.jsx("circle",{cx:v.x,cy:v.y,r:.9,fill:"none",stroke:"#facc15",strokeWidth:.18}),d.jsx("path",{d:`M${v.x-1.4} ${v.y} H${v.x+1.4} M${v.x} ${v.y-1.4} V${v.y+1.4}`,stroke:"#facc15",strokeWidth:.12})]}),d.jsx("g",{"data-testid":"board-darts","data-dimmed":c?"true":void 0,opacity:c?.45:void 0,children:i.map((y,x)=>{const b=x===i.length-1;return d.jsx("g",{"data-testid":"dart-marker","data-label":y.label,children:d.jsx("circle",{cx:y.x,cy:y.y,r:b?.55:.45,fill:b?"#3b82f6":"#60a5fa",stroke:"#ffffff",strokeWidth:.15})},y.id)})})]})})},Va=[20,19,18,17,16,15,_e],dx=3,dw=3;function fw(i){return i.multiplier===0?null:Va.includes(i.segment)?i.segment:null}function pw(){return Object.fromEntries(Va.map(i=>[i,0]))}function xo(i,o){return i.marks[o]>=dx}function hw(i){return Va.every(o=>xo(i,o))}function fx(i,o,s){return i.some((c,f)=>f!==o&&!xo(c,s))}function au(i,o){return i.every(s=>xo(s,o))}function xw(i,o,s){const c=i[o];c.darts+=1;const f=fw(s);if(f===null)return{target:f,hit:0,marks:0,points:0};const h=s.multiplier,m=Math.min(h,dx-c.marks[f]);c.marks[f]+=m;const v=h-m,y=v>0&&fx(i,o,f),x=y?v*f:0,b=m+(y?v:0);return c.points+=x,c.marksCounted+=b,{target:f,hit:h,marks:b,points:x}}function mw(i,o){const s=i[o];return hw(s)&&i.every((c,f)=>f===o||s.points>=c.points)}function gw(i,o){const s=Math.max(1,i),c=Array.from({length:s},()=>({marks:pw(),points:0,darts:0,marksCounted:0}));let f=null;const h=o.map((x,b)=>{const E=b%s,z={player:E,darts:[],marks:0,points:0,over:f!==null};for(const T of x){if(z.over)break;const A=xw(c,E,T);z.darts.push(A),z.marks+=A.marks,z.points+=A.points,mw(c,E)&&(f=E,z.over=!0),z.darts.length>=dw&&(z.over=!0)}return z});let m=-1;h.forEach((x,b)=>{x.darts.length>0&&(m=b)});const v=h[m],y=v&&!v.over?v.player:(m+1)%s;return{players:c,visits:h,current:y,winner:f,finished:f!==null}}function Mu(i){return i.darts>0?i.marksCounted/i.darts*3:null}function Yc(i){return i===_e?{segment:_e,multiplier:2}:{segment:i,multiplier:3}}function bw(i,o){const s=i.players[o];if(!s)return Yc(20);const c=Va.find(h=>!xo(s,h));if(c!==void 0)return Yc(c);const f=Va.find(h=>fx(i.players,o,h));return Yc(f??20)}function yw(i){return["","/","X","Ⓧ"][Math.min(Math.max(i,0),3)]}function px(i){return i===_e?"Bull":String(i)}const vw=3;function n0(i){return i.multiplier===2}function ww(i,o){let s=i.start,c=!i.doubleIn,f=!1;const h=[];for(const m of o){const v=s,y=c,x={remainingBefore:v,remainingAfter:v,scored:0,bust:!1,checkout:!1,over:f,remainingBeforeDart:[],openBeforeDart:[]};for(const b of m){if(x.over)break;x.remainingBeforeDart.push(s),x.openBeforeDart.push(c),!c&&n0(b)&&(c=!0);const E=c?b.segment*b.multiplier:0,z=s-E;(i.doubleOut?z<0||z===1||z===0&&!n0(b):z<0)?(s=v,c=y,x.bust=!0,x.over=!0):(s=z,s===0&&(x.checkout=!0,x.over=!0,f=!0)),x.remainingBeforeDart.length>=vw&&(x.over=!0)}x.remainingAfter=s,x.scored=v-s,h.push(x)}return{remaining:s,opened:c,visits:h,finished:f}}function lo(i){return i===50||i>=2&&i<=40&&i%2===0}function Sw(i){const o=i.segment;return o===_e?4:o===20||o===16?0:o===18||o===12||o===10||o===8?1:o===14||o===6||o===4?2:3}function zw(i){return i.multiplier===3&&i.segment>=19?0:i.multiplier===3&&i.segment>=10?1.5:i.multiplier===1&&i.segment<=20?2:i.segment===_e&&i.multiplier===1?3:4}const nu=[...[20,19,18,17,16,15,14,13,12,11,10].map(i=>({segment:i,multiplier:3})),...Array.from({length:20},(i,o)=>({segment:20-o,multiplier:1})),{segment:_e,multiplier:1},...[9,8,7,6,5,4,3,2,1].map(i=>({segment:i,multiplier:3})),{segment:_e,multiplier:2}],ro=i=>i.segment*i.multiplier;function hx(i,o){if(o<1)return null;if(lo(i))return[i===50?{segment:_e,multiplier:2}:{segment:i/2,multiplier:2}];if(o===1)return null;let s=null;for(const c of nu){const f=i-ro(c);if(!lo(f))continue;const h=f===50?{segment:_e,multiplier:2}:{segment:f/2,multiplier:2},m=zw(c)+Sw(h);(!s||m<s.cost)&&(s={route:[c,h],cost:m})}if(s)return s.route;if(o>=3)for(const c of nu){const f=i-ro(c);if(f<2)continue;const h=hx(f,2);if(h&&h.length===2)return[c,...h]}return null}function xx(i,o){return i<2||i>170?null:hx(i,Math.min(Math.max(o,0),3))}const Ew={segment:20,multiplier:3};function jw(i,o,s){if(!s)return{segment:20,multiplier:2};const c=xx(i,o);if(c)return c[0];if(i<=60){const f=nu.find(h=>ro(h)<i&&lo(i-ro(h)));if(f)return f}return Ew}const bn=3;function qc(i,o=s=>s.arrows.length>=bn){if(!i)return null;const s=i.ends,c=oo(i)?.end;if(c&&!o(c))return c;const f=c?s.indexOf(c):-1;return s.slice(f+1).find(h=>h.arrows.length===0)??null}function oo(i){if(!i)return null;for(let o=i.ends.length-1;o>=0;o--){const s=i.ends[o],c=s.arrows[s.arrows.length-1];if(c)return{end:s,arrow:c}}return null}function Al(i){if(i.dart)return{segment:i.dart.segment,multiplier:i.dart.multiplier};const{segment:o,multiplier:s}=Ru(i.x,i.y);return{segment:o,multiplier:s}}const kw={mode:"practice"};function Tw(i){return[...i.ends].sort((o,s)=>o.endNumber-s.endNumber)}function xa(i){const o=i?.game??kw,s=i?Tw(i):[];if(o.mode==="cricket"){const x=o.players.length>0?o.players:["You"],b=s.filter(B=>B.arrows.length>0),E=gw(x.length,b.map(B=>B.arrows.map(Al))),z=new Map(b.map((B,X)=>[B.id,E.visits[X]])),T=B=>z.get(B.id)?.over??!1,A=qc(i,T),U=new Map;for(const B of b){const X=z.get(B.id);U.set(B.id,{player:X.player,scored:X.points,marks:X.marks})}A&&A.arrows.length===0&&U.set(A.id,{player:E.current,scored:0,marks:0});const D=E.visits[E.visits.length-1],_=D&&!D.over?b.length-1:b.length,O=bw(E,E.current);return{config:o,outcomes:U,isOver:T,next:A,dartsLeft:bn-(A?.arrows.length??0),x01:null,cricket:{state:E,players:x,current:E.current,turn:_,aim:O,aimKey:`${i?.id??""}:${_}:${E.current}:${fa(O)}`},finished:E.finished}}if(o.mode!=="x01"){const x=E=>E.arrows.length>=bn,b=qc(i,x);return{config:o,outcomes:new Map(s.map(E=>[E.id,{scored:E.arrows.reduce((z,T)=>z+T.score,0)}])),isOver:x,next:b,dartsLeft:bn-(b?.arrows.length??0),x01:null,cricket:null,finished:!1}}const c=ww(o,s.map(x=>x.arrows.map(Al))),f=new Map(s.map((x,b)=>[x.id,c.visits[b]])),h=x=>f.get(x.id)?.over??!1,m=qc(i,h),v=bn-(m?.arrows.length??0),y=new Map;for(const x of s){const b=f.get(x.id);y.set(x.id,{scored:b.scored,remainingBefore:b.remainingBefore,remainingAfter:b.remainingAfter,bust:b.bust,checkout:b.checkout})}return{config:o,outcomes:y,isOver:h,next:m,dartsLeft:v,x01:{state:c,remaining:c.remaining,checkout:c.opened?xx(c.remaining,v):null,aim:jw(c.remaining,v,c.opened)},cricket:null,finished:c.finished}}function so(i){return i.mode==="cricket"?"Cricket":i.mode!=="x01"?"Free practice":`${i.start}${i.doubleIn?" double-in":""}`}const Gc=(i,o)=>o>0?i/o:null;function mx(i){const o=i.game;return o?.mode!=="cricket"||o.players.length!==1?null:xa(i).finished?i.ends.reduce((s,c)=>s+c.arrows.length,0):null}function Aw(i,o){return i.segment===o.segment&&i.multiplier===o.multiplier}function Rw(i){return i?.player??0}function Du(i){let o=0,s=0,c=0,f=0,h=0,m=0,v=0,y=null;const x={aimed:0,hit:0},b={aimed:0,hit:0},E={count:0,ton80:0,ton40:0,ton:0},z=new Map;let T=0;const A={games:0,won:0,soloClosed:0,soloBest:null,darts:0,marks:0};for(const D of i){const _=xa(D),O=[...D.ends].filter(q=>q.arrows.length>0&&Rw(_.outcomes.get(q.id)??q.visit)===0).sort((q,V)=>q.endNumber-V.endNumber);if(O.length===0)continue;T+=1;const B=_.x01,X=B?.state.visits??[],Q=[...D.ends].sort((q,V)=>q.endNumber-V.endNumber);if(_.cricket){const q=_.cricket.state.players[0],V=mx(D);_.cricket.players.length>1?(A.games+=1,_.cricket.state.winner===0&&(A.won+=1)):V!==null&&(A.soloClosed+=1,A.soloBest=Math.min(A.soloBest??V,V)),A.darts+=q.darts,A.marks+=q.marksCounted}O.forEach((q,V)=>{const ae=_.outcomes.get(q.id),ee=ae?.scored??q.arrows.reduce((F,le)=>F+le.score,0);if(o+=q.arrows.length,_.cricket||(s+=q.arrows.length,c+=ee,E.count+=1,ee===180?E.ton80+=1:ee>=140?E.ton40+=1:ee>=100&&(E.ton+=1)),B){V<3&&(f+=q.arrows.length,h+=ee),ae?.checkout&&(m+=1,y=Math.max(y??0,ee));const F=X[Q.indexOf(q)];q.arrows.forEach((le,te)=>{const ue=F?.remainingBeforeDart[te],He=F?.openBeforeDart[te];ue!==void 0&&He&&D.game?.mode==="x01"&&D.game.doubleOut&&lo(ue)&&(v+=1)})}for(const F of q.arrows){const le=F.dart?.aim;if(!le)continue;const te=Aw(Al(F),le);le.multiplier===2?(x.aimed+=1,te&&(x.hit+=1)):le.multiplier===3&&(b.aimed+=1,te&&(b.hit+=1));const ue=fa(le),He=ux(le),Ye=z.get(ue)??{offsets:[],hits:0};Ye.offsets.push({x:F.x-He.x,y:F.y-He.y}),te&&(Ye.hits+=1),z.set(ue,Ye)}})}const U=[...z.entries()].map(([D,{offsets:_,hits:O}])=>{const B=ub(_.map((X,Q)=>({id:String(Q),x:X.x,y:X.y,score:0,isX:!1,isMiss:!1,timestamp:Q})));return{aim:D,darts:_.length,offsets:_,meanRadius:B.meanRadius,cep:B.cep,radialStdDev:B.radialStdDev,extremeSpread:B.extremeSpread,bias:{x:B.centroid.x,y:B.centroid.y},hits:O}}).sort((D,_)=>_.darts-D.darts||D.aim.localeCompare(_.aim));return{sessions:T,darts:o,scoringDarts:s,points:c,threeDartAverage:s>0?c/s*3:null,firstNineAverage:f>0?h/f*3:null,legsWon:m,dartsAtDouble:v,checkoutPercent:Gc(m,v),highestCheckout:y,doubles:{...x,rate:Gc(x.hit,x.aimed)},trebles:{...b,rate:Gc(b.hit,b.aimed)},visits:E,grouping:U,cricket:{...A,mpr:Mu({darts:A.darts,marksCounted:A.marks})}}}function Mw(i,o){return o<3?"Not enough darts":i<=1.5?"Excellent":i<=2.5?"Good":i<=4?"Fair":"Wide"}function Dw(i){const o=[];return Math.abs(i.y)>=.05&&o.push(`${Math.abs(i.y).toFixed(1)} cm ${i.y>0?"low":"high"}`),Math.abs(i.x)>=.05&&o.push(`${Math.abs(i.x).toFixed(1)} cm ${i.x>0?"right":"left"}`),o.length>0?o.join(", "):"centred"}const Cw=i=>i.ends.reduce((o,s)=>o+s.arrows.length,0),lt=(i,o)=>`${i} ${o}${i===1?"":"s"}`;function Cu(i){return i===null?"–":i.toFixed(2)}function Ow(i){const o=xa(i),s=Cw(i);if(o.cricket){const{state:f,players:h}=o.cricket;if(h.length===1)return f.finished?`Closed out in ${lt(s,"dart")}`:`Not finished · ${lt(s,"dart")}`;const m=`MPR ${Cu(Mu(f.players[0]))}`;return f.winner===null?`Not finished · ${m}`:`${h[f.winner]} won · ${m}`}if(o.x01)return o.finished?`Leg won in ${lt(s,"dart")}`:`Not finished · ${o.x01.remaining} left`;const c=Du([i]).threeDartAverage;return`${lt(s,"dart")} · average ${c===null?"–":c.toFixed(2)}`}function Nw(i,o){return o===void 0?null:o===null?`First game: your personal best is ${lt(i,"dart")}`:i<o?`New personal best! (was ${lt(o,"dart")})`:`Personal best: ${lt(o,"dart")}`}function $w(i,o=null){let s=null;for(const c of i){if(c.id===o)continue;const f=mx(c);f!==null&&(s===null||f<s)&&(s=f)}return s}const gx=uo.playerNamesKey,i0=["#14532d","#1d4ed8","#b45309","#7e22ce"];function gt(i){return i0[i%i0.length]}function bx(i){return i===0?"You":`Player ${i+1}`}function yx(i,o){return Array.from({length:o},(s,c)=>(i[c]??"").trim().slice(0,Eu)||bx(c))}function vx(){let i=null;try{i=JSON.parse(localStorage.getItem(gx)??"null")}catch{i=null}const o=Array.isArray(i)?i.map(s=>typeof s=="string"?s:""):[];return yx(o,Cl)}function Uw(i){const o=vx();i.forEach((s,c)=>{c<Cl&&(o[c]=s)});try{localStorage.setItem(gx,JSON.stringify(o))}catch{}}const wx=u.table`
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
`,Sx=({marks:i,color:o})=>i<=0?null:d.jsxs("svg",{viewBox:"-10 -10 20 20",role:"img","aria-label":yw(i),style:{display:"block",margin:"0 auto",width:"var(--cs-mark, 18px)",height:"var(--cs-mark, 18px)"},children:[d.jsx("path",{d:i>=2?"M-5.5 -5.5 L5.5 5.5 M5.5 -5.5 L-5.5 5.5":"M-5.5 5.5 L5.5 -5.5",stroke:o,strokeWidth:2.4,strokeLinecap:"round",fill:"none"}),i>=3&&d.jsx("circle",{r:8.5,stroke:o,strokeWidth:2,fill:"none"})]}),_w=u(wx)`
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
`,Bw=({state:i,players:o,current:s,testId:c="cricket-scoreboard"})=>{const f=o.length===1,h=m=>m===s?{background:`${gt(m)}14`}:void 0;return d.jsxs(_w,{"data-testid":c,"data-layout":"rows",children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{scope:"col","aria-label":"Player"}),Va.map(m=>d.jsx("th",{scope:"col","data-dead":au(i.players,m),children:px(m)},m)),!f&&d.jsx("th",{scope:"col",children:"Pts"})]})}),d.jsx("tbody",{children:i.players.map((m,v)=>d.jsxs("tr",{children:[d.jsx("th",{scope:"row",title:o[v],"data-testid":"cricket-player","data-current":v===s,style:v===s?{background:gt(v),color:"#ffffff"}:{color:gt(v)},children:o[v]}),Va.map(y=>d.jsx("td",{"data-testid":`cricket-marks-${y}-${v}`,"data-marks":m.marks[y],"data-dead":au(i.players,y),style:h(v),children:d.jsx(Sx,{marks:m.marks[y],color:gt(v)})},y)),!f&&d.jsx("td",{className:"points","data-testid":`cricket-points-${v}`,style:h(v),children:m.points})]},v))})]})},zx=i=>{if(i.rows)return d.jsx(Bw,{...i});const{state:o,players:s,current:c,totals:f=!1,testId:h="cricket-scoreboard"}=i,m=s.length===1,v=y=>y===c?{background:`${gt(y)}14`}:void 0;return d.jsxs(wx,{"data-testid":h,children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{scope:"col","aria-label":"Target"}),s.map((y,x)=>d.jsx("th",{scope:"col",title:y,"data-testid":"cricket-player","data-current":x===c,style:x===c?{background:gt(x),color:"#ffffff"}:{color:gt(x)},children:y},x))]})}),d.jsx("tbody",{children:Va.map(y=>d.jsxs("tr",{"data-dead":au(o.players,y),children:[d.jsx("th",{scope:"row",children:px(y)}),o.players.map((x,b)=>d.jsx("td",{"data-testid":`cricket-marks-${y}-${b}`,"data-marks":x.marks[y],style:v(b),children:d.jsx(Sx,{marks:x.marks[y],color:gt(b)})},b))]},y))}),(!m||f)&&d.jsxs("tfoot",{children:[!m&&d.jsxs("tr",{children:[d.jsx("th",{scope:"row",children:"Pts"}),o.players.map((y,x)=>d.jsx("td",{"data-testid":`cricket-points-${x}`,style:v(x),children:y.points},x))]}),f&&d.jsxs(d.Fragment,{children:[d.jsxs("tr",{className:"minor",children:[d.jsx("th",{scope:"row",children:"Darts"}),o.players.map((y,x)=>d.jsx("td",{"data-testid":`cricket-darts-${x}`,children:y.darts},x))]}),d.jsxs("tr",{className:"minor",children:[d.jsx("th",{scope:"row",children:"MPR"}),o.players.map((y,x)=>d.jsx("td",{"data-testid":`cricket-mpr-${x}`,children:Cu(Mu(y))},x))]})]})]})]})},Lw=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,Hw=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Yw=u.h2`
  margin: 0;
  font-size: 16px;
  color: #1f2937;
`,Xc=u.div`
  display: flex;
  gap: 6px;
`,qw=u.div`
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
`,Gw=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,Xw=u.div`
  font-size: 22px;
  font-weight: 800;
  color: #14532d;
`,Qw=[{value:1,label:"Single"},{value:2,label:"Double"},{value:3,label:"Treble"}],l0=({title:i,initial:o,allowMiss:s,onPick:c,onClose:f,testId:h})=>{const[m,v]=w.useState(o.segment||20),[y,x]=w.useState(o.multiplier||1),b={segment:m,multiplier:m===_e&&y===3?2:y};return d.jsx(Lw,{onClick:f,"data-testid":h,children:d.jsxs(Hw,{onClick:E=>E.stopPropagation(),children:[d.jsx(Yw,{children:i}),d.jsx(Xc,{children:Qw.map(E=>d.jsx(fi,{$active:b.multiplier===E.value,disabled:m===_e&&E.value===3,onClick:()=>x(E.value),"data-testid":`pick-multiplier-${E.value}`,children:E.label},E.value))}),d.jsx(qw,{children:Array.from({length:20},(E,z)=>z+1).map(E=>d.jsx(fi,{$active:m===E,onClick:()=>v(E),"data-testid":`pick-segment-${E}`,children:E},E))}),d.jsxs(Xc,{children:[d.jsx(fi,{$active:m===_e,onClick:()=>v(_e),"data-testid":"pick-segment-25",children:"Bull (25 / 50)"}),s&&d.jsx(fi,{onClick:()=>c({segment:0,multiplier:0}),"data-testid":"pick-miss",children:"Miss"})]}),d.jsxs(Gw,{children:[d.jsx(Xw,{"data-testid":"pick-preview",children:fa(b)}),d.jsxs(Xc,{children:[d.jsx(fi,{onClick:f,children:"Cancel"}),d.jsx(fi,{$active:!0,onClick:()=>c(b),"data-testid":"pick-confirm",children:"OK"})]})]})]})})},Vw=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,Zw=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow: auto;
`,Kw=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`,Jw=u.h2`
  margin: 0;
  font-size: 18px;
  color: #14532d;
`,Pw=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,Ww=u.div`
  display: flex;
  gap: 16px;
  font-size: 13px;

  a {
    color: #6b7280;
  }
`,Fw=({onClose:i})=>d.jsx(Vw,{onClick:i,"data-testid":"darts-menu",children:d.jsxs(Zw,{onClick:o=>o.stopPropagation(),children:[d.jsxs(Kw,{children:[d.jsx(Jw,{children:"Darts"}),d.jsx(Pw,{onClick:i,"aria-label":"Close","data-testid":"darts-menu-close",children:"×"})]}),d.jsx(P0,{}),d.jsxs(Ww,{children:[d.jsx("a",{href:Xt("/about/"),"data-testid":"about-link",children:"About"}),d.jsx("a",{href:Xt("/../archery/"),"data-testid":"archery-link",children:"Archery app"})]})]})}),Iw=200;async function Ex(i){const o=[];for(let s=1;;s++){const{sessions:c,pagination:f}=await i.getSessions({page:s,limit:Iw});if(o.push(...c),c.length===0||s>=f.totalPages)return o}}async function e6(i){const o=await Ex(i);return Promise.all(o.map(async s=>await i.getSession(s.id)))}async function t6(i,o){const s=(await Ex(i)).filter(f=>f.id!==o&&f.isComplete&&f.game?.mode==="cricket"&&f.game.players.length===1),c=await Promise.all(s.map(async f=>await i.getSession(f.id)));return $w(c,o)}const Fe="#14532d",a6=su`
  #root {
    width: 100%;
  }
`,n6=u.div`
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
`,Ou=u.h1`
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
    ${i=>i.$variant==="primary"?Fe:i.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${i=>i.$variant==="primary"?Fe:i.$variant==="danger"?"#ef4444":"#ffffff"};
  color: ${i=>i.$variant?"#ffffff":"#1f2937"};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,i6=u.span`
  min-width: 44px;
  text-align: center;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 600;
  background: ${i=>i.$empty?"#f3f4f6":"#dcfce7"};
  color: ${i=>i.$empty?"#9ca3af":Fe};
`,l6=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 8px;
`,r6=u.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 14px;
  width: min(640px, 100%);
  max-height: 94vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,o6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,s6=u.h2`
  margin: 0;
  font-size: 18px;
  color: ${Fe};
`,c6=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,u6=u.div`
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
`,d6=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`,f6=u.div`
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
`,p6=u.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`,Pr=u.p`
  margin: 0;
  font-size: 12px;
  color: #6b7280;
`,h6=u.ol`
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
`,x6=u.h3`
  margin: 0;
  font-size: 15px;
  color: ${Fe};
`,m6=10,r0=(i,o=1)=>i===null?"–":i.toFixed(o),Qc=i=>i===null?"–":`${(i*100).toFixed(1)}%`,Rt=({label:i,value:o,testId:s})=>d.jsxs(f6,{"data-testid":s,children:[d.jsx("div",{className:"value",children:o}),d.jsx("div",{className:"label",children:i})]}),g6=({group:i})=>d.jsxs("svg",{viewBox:"-6 -6 12 12",width:180,height:180,"data-testid":"grouping-scatter",style:{background:"#f3f4f6",borderRadius:8},children:[d.jsx("circle",{r:i.cep,fill:"rgba(20, 83, 45, 0.15)"}),d.jsx("path",{d:"M-6 0 H6 M0 -6 V6",stroke:"#9ca3af",strokeWidth:.05}),i.offsets.map((s,c)=>d.jsx("circle",{cx:Math.max(-6,Math.min(6,s.x)),cy:Math.max(-6,Math.min(6,s.y)),r:.22,fill:"#3b82f6","data-testid":"grouping-dart"},c)),d.jsx("circle",{cx:i.bias.x,cy:i.bias.y,r:.35,fill:"none",stroke:"#dc2626",strokeWidth:.12})]});function b6(i,o){if(o==="all")return!0;const s=i.game??{mode:"practice"};return o==="practice"?s.mode==="practice":o==="cricket"?s.mode==="cricket":s.mode==="x01"&&String(s.start)===o}const y6=({onClose:i})=>{const[o,s]=w.useState(null),[c,f]=w.useState("all"),[h,m]=w.useState(0),[v,y]=w.useState(null);w.useEffect(()=>{e6(Rl()).then(s,z=>{s([])})},[]);const x=w.useMemo(()=>(o??[]).filter(z=>z.arrowCount>0&&b6(z,c)).slice(0,h||void 0),[o,c,h]),b=w.useMemo(()=>Du(x),[x]),E=b.grouping.find(z=>z.aim===v)??b.grouping[0]??null;return d.jsx(l6,{onClick:i,"data-testid":"darts-stats",children:d.jsxs(r6,{onClick:z=>z.stopPropagation(),children:[d.jsxs(o6,{children:[d.jsx(s6,{children:"Stats"}),d.jsx(c6,{onClick:i,"aria-label":"Close","data-testid":"stats-close",children:"×"})]}),d.jsxs(u6,{children:[d.jsxs("select",{value:c,onChange:z=>f(z.target.value),"data-testid":"stats-game-filter","aria-label":"Game",children:[d.jsx("option",{value:"all",children:"All games"}),d.jsx("option",{value:"practice",children:"Free practice"}),d.jsx("option",{value:"501",children:"501"}),d.jsx("option",{value:"301",children:"301"}),d.jsx("option",{value:"cricket",children:"Cricket"})]}),d.jsxs("select",{value:h,onChange:z=>m(Number(z.target.value)),"data-testid":"stats-range-filter","aria-label":"Sessions",children:[d.jsx("option",{value:0,children:"All sessions"}),d.jsx("option",{value:1,children:"Last session"}),d.jsx("option",{value:5,children:"Last 5 sessions"}),d.jsx("option",{value:10,children:"Last 10 sessions"})]})]}),o===null?d.jsx(Pr,{children:"Loading…"}):d.jsxs(d.Fragment,{children:[d.jsxs(Pr,{"data-testid":"stats-scope",children:[b.sessions," session",b.sessions===1?"":"s"," ·"," ",b.darts," darts"]}),d.jsxs(d6,{children:[d.jsx(Rt,{label:"3-dart average",value:r0(b.threeDartAverage,2),testId:"stat-3da"}),d.jsx(Rt,{label:"First 9 average (x01)",value:r0(b.firstNineAverage,2),testId:"stat-first9"}),d.jsx(Rt,{label:`Checkout % (${b.legsWon}/${b.dartsAtDouble} darts at double)`,value:Qc(b.checkoutPercent),testId:"stat-checkout"}),d.jsx(Rt,{label:"Highest checkout",value:b.highestCheckout===null?"–":String(b.highestCheckout),testId:"stat-high-checkout"}),d.jsx(Rt,{label:`Doubles hit (${b.doubles.hit}/${b.doubles.aimed} aimed)`,value:Qc(b.doubles.rate),testId:"stat-doubles"}),d.jsx(Rt,{label:`Trebles hit (${b.trebles.hit}/${b.trebles.aimed} aimed)`,value:Qc(b.trebles.rate),testId:"stat-trebles"}),d.jsx(Rt,{label:"180s",value:String(b.visits.ton80),testId:"stat-180"}),d.jsx(Rt,{label:"140+",value:String(b.visits.ton40),testId:"stat-140"}),d.jsx(Rt,{label:"100+",value:String(b.visits.ton),testId:"stat-100"}),d.jsx(Rt,{label:"MPR (cricket)",value:Cu(b.cricket.mpr),testId:"stat-mpr"}),d.jsx(Rt,{label:`Cricket games won with friends (of ${b.cricket.games})`,value:String(b.cricket.won),testId:"stat-cricket-won"}),d.jsx(Rt,{label:`Solo cricket best (${lt(b.cricket.soloClosed,"game")} closed out)`,value:b.cricket.soloBest===null?"–":lt(b.cricket.soloBest,"dart"),testId:"stat-cricket-solo-best"})]}),E?d.jsxs(p6,{"data-testid":"grouping",children:[d.jsx(g6,{group:E}),d.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[d.jsxs("label",{children:["Aimed at"," ",d.jsx("select",{value:E.aim,onChange:z=>y(z.target.value),"data-testid":"grouping-aim",children:b.grouping.map(z=>d.jsxs("option",{value:z.aim,children:[z.aim," (",z.darts,")"]},z.aim))})]}),d.jsx("strong",{"data-testid":"grouping-assessment",children:Mw(E.meanRadius,E.darts)}),d.jsxs("span",{"data-testid":"grouping-bias",children:["Bias: ",Dw(E.bias)]}),d.jsxs("span",{"data-testid":"grouping-hits",children:["In the bed: ",E.hits,"/",E.darts]}),d.jsxs("span",{children:["Mean radius ",E.meanRadius.toFixed(1)," cm"]}),d.jsxs("span",{children:["CEP ",E.cep.toFixed(1)," cm"]}),d.jsxs("span",{children:["Radial SD ",E.radialStdDev.toFixed(1)," cm"]}),d.jsxs("span",{children:["Extreme spread ",E.extremeSpread.toFixed(1)," cm"]})]})]}):d.jsx(Pr,{children:"Grouping needs darts with an aim point."}),x.length>0&&d.jsxs(d.Fragment,{children:[d.jsx(x6,{children:"Recent games"}),d.jsx(h6,{"data-testid":"recent-games",children:x.slice(0,m6).map(z=>d.jsxs("li",{"data-testid":"recent-game",children:[d.jsx("span",{className:"date",children:new Date(z.startTime).toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}),d.jsxs("span",{className:"game",children:[so(z.game??{mode:"practice"}),z.game?.mode==="cricket"&&z.game.players.length>1&&` (${z.game.players.join(", ")})`]}),d.jsx("span",{className:"result","data-testid":"recent-game-result",children:Ow(z)})]},z.id))})]}),d.jsx(Pr,{children:"Only your darts count (player 1 in a game with friends). Cricket darts count for the hit rates and grouping, not the 3-dart average; MPR is the marks that closed or scored per three darts. Busted visits count as darts thrown that score 0. Checkout % = legs won / darts thrown at a double on a one-dart finish (2–40 even, or the bull). Grouping uses each dart's offset from the middle of the bed it was aimed at; the red ring is the bias and the shaded disc the CEP (half the darts). The assessment thresholds are provisional."})]})]})})},v6=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,w6=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px 16px;
  width: min(460px, 100%);
  max-height: calc(100dvh - 24px);
  overflow: auto;
`,S6=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,z6=u.h2`
  margin: 0;
  font-size: 18px;
  color: ${Fe};
`,E6=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,j6=u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0;

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`,k6=u.button`
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 2px solid ${i=>i.$active?Fe:"#e5e7eb"};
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
`,T6=u.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`,A6=u.p`
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.4;
  color: #374151;
  background: #f9fafb;
  border-radius: 8px;
  padding: 8px 10px;
`,R6=u.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
`,M6=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #374151;
`,D6=u.button`
  width: 38px;
  height: 36px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid ${i=>i.$active?Fe:"#d1d5db"};
  background: ${i=>i.$active?Fe:"#ffffff"};
  color: ${i=>i.$active?"#ffffff":"#1f2937"};
`,C6=u.div`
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
`,O6=u.p`
  margin: 0 0 10px;
  font-size: 13px;
  color: #92400e;
`,N6=[{id:"practice",name:"Free practice",about:"Throw at an aim point of your choice"},{id:"501",name:"501",about:"Double-out"},{id:"301",name:"301",about:"Double-out; double-in optional"},{id:"cricket",name:"Cricket",about:"20 to 15 and the bull; 1–4 players"}],$6=({onStart:i,onClose:o,current:s,dartsInProgress:c})=>{const[f,h]=w.useState(s.mode==="x01"?s.start===501?"501":"301":s.mode),[m,v]=w.useState(s.mode==="x01"&&s.doubleIn),[y,x]=w.useState(vx),[b,E]=w.useState(s.mode==="cricket"?s.players.length:2),z=()=>{if(f==="practice")i({mode:"practice"});else if(f==="cricket"){const T=yx(y,b);Uw(T),i({mode:"cricket",players:T})}else i({mode:"x01",start:f==="501"?501:301,doubleIn:f==="301"&&m,doubleOut:!0})};return d.jsx(v6,{onClick:o,children:d.jsxs(w6,{onClick:T=>T.stopPropagation(),role:"dialog","aria-label":"Choose a game","data-testid":"game-setup",children:[d.jsxs(S6,{children:[d.jsx(z6,{children:"Choose a game"}),d.jsx(E6,{onClick:o,"aria-label":"Close","data-testid":"game-setup-close",children:"×"})]}),d.jsx(j6,{children:N6.map(T=>d.jsxs(k6,{$active:f===T.id,onClick:()=>h(T.id),"data-testid":`game-${T.id}`,children:[d.jsx("strong",{children:T.name}),d.jsx("span",{children:T.about})]},T.id))}),f==="301"&&d.jsxs(T6,{children:[d.jsx("input",{type:"checkbox",checked:m,onChange:T=>v(T.target.checked),"data-testid":"game-double-in"}),"Double-in (points count from the first double)"]}),f==="cricket"&&d.jsxs(d.Fragment,{children:[d.jsxs(A6,{"data-testid":"cricket-rules",children:[d.jsx("strong",{children:"How to play:"})," hit 20 to 15 and the bull three times each to close them (a double counts 2, a treble 3; the outer bull 1, the bullseye 2). Once you have closed a number, more hits on it score its value until everyone has closed it. Close everything with the most points to win. Solo: close everything in as few darts as you can."]}),d.jsxs(R6,{children:[d.jsxs(M6,{role:"group","aria-label":"Players",children:["Players",Array.from({length:Cl},(T,A)=>A+1).map(T=>d.jsx(D6,{$active:b===T,"aria-pressed":b===T,onClick:()=>E(T),"data-testid":`players-${T}`,children:T},T))]}),d.jsx(C6,{children:Array.from({length:b},(T,A)=>d.jsx("input",{value:y[A]??"",placeholder:bx(A),maxLength:Eu,"aria-label":`Player ${A+1} name`,onChange:U=>x(D=>D.map((_,O)=>O===A?U.target.value:_)),"data-testid":`player-name-${A}`},A))}),d.jsx(Zt,{children:"Player 1 is you: only your darts count in your stats."})]})]}),c>0&&d.jsxs(O6,{"data-testid":"game-switch-note",children:["The game in progress (",c," dart",c===1?"":"s",") is saved and finished first."]}),d.jsx(da,{$variant:"primary",onClick:z,"data-testid":"game-start",style:{width:"100%"},children:"Start"})]})})};function o0(i,o,s,c){const f=s.segment*s.multiplier;return{x:i,y:o,score:f,isX:!1,isMiss:s.multiplier===0,timestamp:c,dart:s}}function U6(i,o){let s=Promise.resolve(),c=null;const f=O=>{c=O,o.onSession(O)},h=async O=>await i.getSession(O),m=async O=>{try{return await h(O)}catch(B){if(B instanceof db&&B.status===404)return null;throw B}},v=async O=>{let B=await h(O);const X=xa(B);let Q=!1;for(const q of B.ends){const V=X.outcomes.get(q.id);V&&JSON.stringify(V)!==JSON.stringify(q.visit)&&(await i.updateEnd(O,q.id,{visit:V}),Q=!0)}return X.finished&&!B.isComplete&&(await i.updateSession(O,{isComplete:!0,endTime:Date.now()}),Q=!0),Q&&(B=await h(O)),B},y=async O=>O.isComplete?xa(O).finished?(await i.updateSession(O.id,{isComplete:!1}),!0):!1:!0,x=O=>{const B=async()=>{let X=c?.id??null;try{X=await O(c,Q=>{X=Q}),f(X?await v(X):null),o.onError(null)}catch{o.onError("Could not save the last change.");try{f(X?await m(X):null)}catch{}}};s=s.then(B,B)};return{resume:()=>{const O=async()=>{try{const{sessions:X}=await i.getSessions({limit:1}),Q=X[0];Q&&!Q.isComplete&&f(await h(Q.id))}catch{}},B=s.then(O,O);return s=B,B},startGame:O=>x(async(B,X)=>{const Q=B?await m(B.id):null;if(Q&&!Q.isComplete&&(Q.arrowCount>0?await i.updateSession(Q.id,{isComplete:!0,endTime:Date.now()}):await i.deleteSession(Q.id)),O.mode==="practice")return null;const{id:q}=await i.createSession({game:O});return X(q),q}),throwDart:(O,B,X=null)=>{const Q=Date.now();x(async(q,V)=>{if(q?.isComplete)return q.id;let ae=q?.id;ae||(ae=(await i.createSession({game:{mode:"practice"}})).id,V(ae));const ee=xa(q),F=ee.next??await i.createEnd(ae,{}),{segment:le,multiplier:te}=Ru(O,B),ue=ee.x01?ee.x01.aim:ee.cricket?X&&X.key===ee.cricket.aimKey?X.bed:ee.cricket.aim:X?.bed??null;return await i.addArrow(F.id,o0(O,B,{segment:le,multiplier:te,aim:ue},Q)),ae})},undo:()=>x(async O=>{if(!O)return null;const B=oo(O);return!B||!await y(O)||await i.removeArrow(B.arrow.id),O.id}),editLastDart:O=>x(async B=>{const X=oo(B);if(!B||!X||!await y(B))return B?.id??null;const Q=rw(X.arrow.x,X.arrow.y,O);return await i.removeArrow(X.arrow.id),await i.addArrow(X.end.id,o0(Q.x,Q.y,{segment:O.segment,multiplier:O.multiplier,aim:X.arrow.dart?.aim??null,edited:!0},X.arrow.timestamp)),B.id}),finishSession:()=>x(async O=>O?(await i.updateSession(O.id,{isComplete:!0,endTime:Date.now()}),O.id):null),newSession:()=>x(async()=>null),settled:async()=>{let O=null;for(;O!==s;)O=s,await s}}}function _6(){const[i,o]=w.useState(null),[s,c]=w.useState(!0),[f,h]=w.useState(null),m=w.useMemo(()=>U6(Rl(),{onSession:o,onError:h}),[]);return w.useEffect(()=>{let v=!1;return m.resume().finally(()=>{v||c(!1)}),()=>{v=!0}},[m]),{session:i,isLoading:s,error:f,startGame:m.startGame,throwDart:m.throwDart,undo:m.undo,editLastDart:m.editLastDart,finishSession:m.finishSession,newSession:m.newSession}}function jx(i,o){const s=o?i:null,[c,f]=w.useState(null);return w.useEffect(()=>{if(!s)return;let h=!1;return t6(Rl(),s).then(m=>{h||f({key:s,best:m})},m=>{}),()=>{h=!0}},[s]),s&&c?.key===s?c.best:void 0}function B6(i){const o=w.useCallback(s=>{const c=window.matchMedia(i);return c.addEventListener("change",s),()=>c.removeEventListener("change",s)},[i]);return w.useSyncExternalStore(o,()=>window.matchMedia(i).matches,()=>!1)}function L6(i){const[o,s]=w.useState(new Map),c=w.useRef([]),f=w.useCallback(async()=>{if(!i){s(new Map);return}const h=await fb(i);c.current.forEach(v=>URL.revokeObjectURL(v)),c.current=[];const m=new Map;for(const v of h.sort((y,x)=>y.createdAt-x.createdAt)){const y=URL.createObjectURL(v.blob);c.current.push(y),m.set(v.endId,[...m.get(v.endId)??[],y])}s(m)},[i]);return w.useEffect(()=>{f()},[f]),w.useEffect(()=>()=>{c.current.forEach(h=>URL.revokeObjectURL(h))},[]),{pictures:o,refresh:f}}function H6({number:i,player:o,darts:s,result:c,notes:f=[]}){return[`${[`Visit ${i}`,...o?[o]:[],...s].join(" · ")} = ${c}`,...f].join(" · ")}function Y6(i,o,s){return i.map(c=>{const f=o.get(c.id)??[],h=f.length>0?s(c):"";return{visit:c,photos:f.map(m=>({key:m,url:m,alt:`Visit ${c.endNumber} picture`,caption:h}))}})}const q6=u.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${Fe};

  @media ${Ae} {
    font-size: 24px;
    min-width: 50px;
  }
`,G6=u.div`
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 15px;
  color: #374151;
`,X6=u.div`
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #111827;

  @media ${Ae} {
    font-size: 30px;
  }
`,s0=u.div`
  font-size: 15px;
  font-weight: 600;
  color: ${Fe};
`,kx=u.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${i=>i.$tone==="bust"?"#dc2626":Fe};
`,Tx=u.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`,c0="(100vw - 2 * var(--darts-pad-x))",Q6=`max(min(240px, ${c0} * 0.5), ${c0} * 0.42, min(100vw - 100dvh - 20px, 520px))`,V6="clamp(200px, 30vw, 280px)",Z6=su`
  @media ${Ae} {
    :root {
      --darts-pad-x: 16px;
      --darts-side: ${i=>i.$cricket?V6:Q6};
      --local-note-left: auto;
      --local-note-right: var(--darts-pad-x);
      --local-note-transform: none;
      --local-note-width: var(--darts-side);
      --local-note-max-width: none;
    }
  }

  @media ${Ae} and (max-width: 768px) {
    :root {
      --darts-pad-x: 8px;
    }
  }
`,K6=u.div`
  ${W0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${xi}, 0px));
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

  ${c2}

  @media ${Ae} {
    --pad-bottom: var(--pad-y);
    gap: 6px 8px;
    grid-template-columns: minmax(0, 1fr) var(--darts-side);
  }
`,vi="(min-width: 769px) and (min-height: 501px)",J6=u.div`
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

  /* Side column: compact cards, so they and the buttons fit beside the
     board (and above the note) on the shortest phones */
  @media ${Ae} {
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
`,P6=u(Zt)`
  @media ${Ae}, (max-height: 600px) {
    display: none;
  }
`,W6=u(mn)`
  /* Side column: one line, so the buttons never drop to a line of their own
     (40px more on the shortest phones). The visit line wraps instead, and
     a game name too long for the column shrinks to an ellipsis. */
  @media ${Ae} {
    flex-wrap: nowrap;
    gap: 6px;
  }
`,F6=u.div`
  min-width: 0;

  .nowrap {
    white-space: nowrap;
  }
`,I6=u.div`
  ${u2}
  width: 100%;

  @media ${vi} {
    max-height: calc(100vw - 32px);
  }

  /* One screen tall, less the screen's padding (the note is under the side
     column, not the board) */
  @media ${Ae} {
    height: calc(100dvh - 2 * var(--pad-y));
  }
`,e4=u.div`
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
  @media ${Ae} {
    margin-bottom: max(0px, var(${xi}, 0px) - var(--pad-y));

    button {
      padding: 9px 10px;
      font-size: 14px;
    }
  }
`,t4=u.div`
  color: #b91c1c;
  font-size: 13px;
`,a4=u.ol`
  --photo-h: 140px;
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  @media ${Ae} {
    --photo-h: 120px;
  }

  @media (max-width: 480px) {
    --photo-h: 150px;
  }
`,n4=u.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`,i4=u(eu)`
  margin-left: 6px;

  @media (max-width: 480px) {
    flex-basis: 100%;
    margin-left: 0;
  }
`,Ax=`(max-width: 480px), ${Ae}`,u0=u.span`
  @media ${Ax} {
    display: none;
  }
`,d0=u(da)`
  @media ${Ax} {
    padding: 10px 12px;
  }

  @media ${Ae} {
    padding: 6px 10px;
  }
`,l4=u.button`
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

  @media ${Ae} {
    max-width: calc(100% + 6px);
    gap: 4px;
    margin-left: -6px;
    padding: 2px 6px;
  }
`,f0=u.div`
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;

  @media ${Ae} {
    font-size: 17px;
  }
`,r4=u.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,o4=u.button`
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
  white-space: nowrap;
`,s4=u.div`
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
  color: #374151;
  opacity: 0.65;

  @media ${Ae} {
    font-size: 14px;
  }
`,c4=u(pa)`
  @media ${Ae} {
    [data-testid='aim-button'] {
      padding: 4px 8px;
      font-size: 13px;
    }
  }
`,u4="calc(52px + var(--score-cols) * 64px)",d4="calc(60px + var(--score-cols) * 48px)",f4="calc(68px + var(--score-cols) * 84px)",p4="calc(84px + var(--score-cols) * 104px)",h4="(orientation: landscape) and (min-height: 700px)",x4="(orientation: landscape) and (min-height: 950px)",m4=`${vi} and (orientation: portrait)`,Nu="(orientation: portrait) and (max-width: 768px)",g4=u.div`
  grid-area: target;
  --score-width: ${u4};
  width: 100%;
  min-width: 0;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;

  @media ${Nu} {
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

  @media ${h4}, ${m4} {
    --score-width: ${f4};
    --cs-row: 30px;
    --cs-head: 34px;
    --cs-font: 17px;
    --cs-mark: 24px;
    gap: 20px;
  }

  @media ${x4} {
    --score-width: ${p4};
    --cs-row: 40px;
    --cs-head: 44px;
    --cs-font: 21px;
    --cs-mark: 30px;
    gap: 28px;
  }

  /* Side column layout: one screen tall (less the screen's padding; the
     local data note is under the side column), in view if the column
     scrolls; narrow player columns */
  @media ${Ae} {
    --score-width: ${d4};
    --cs-font: 13px;
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 2 * var(--pad-y));
    min-height: 0;
  }
`,b4=u.div`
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
`,y4=u(pa)`
  flex: none;
  width: 100%;
  max-width: 480px;
  padding: 6px 8px;

  @media ${Nu} {
    max-width: 560px;
  }

  @media (orientation: landscape) {
    width: var(--score-width);
    max-width: none;
  }
`,v4=ou`
  0% { opacity: 0; }
  12% { opacity: 1; }
  70% { opacity: 1; }
  100% { opacity: 0; }
`,w4=u.div`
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
  animation: ${v4} 1.8s ease forwards;
`;function gn(i){return fa(Al(i))}const S4={segment:20,multiplier:3};function z4(i){const o=Du([i]).threeDartAverage;return o===null?"–":o.toFixed(2)}const E4=({onMenu:i,onStats:o})=>d.jsxs("div",{style:{display:"flex",flex:"none",gap:6},children:[d.jsxs(d0,{onClick:o,"aria-label":"Stats",title:"Stats","data-testid":"darts-stats-button",children:["📊",d.jsx(u0,{children:" Stats"})]}),d.jsxs(d0,{onClick:i,"aria-label":"Menu",title:"Menu","data-testid":"darts-menu-button",children:["☰",d.jsx(u0,{children:" Menu"})]})]}),$u=(i,o)=>o===0&&i==="You";function p0(i,o){return $u(i,o)?"Your turn":`${i}'s turn`}function j4(i,o){return $u(i,o)?"You win!":`${i} wins!`}function k4(i,o){return $u(i,o)?"your":`${i}'s`}function Rx(i){const o=i?.scored?` +${i.scored}`:"";return`${lt(i?.marks??0,"mark")}${o}`}function Mx(i,o,s){if(s)return Rx(o);const c=i?.arrows??[];return String(o?.scored??c.reduce((f,h)=>f+h.score,0))}const iu=({visit:i,outcome:o,cricket:s=!1})=>{const c=o?.bust,f=i?.arrows??[];return d.jsxs(G6,{"data-testid":"visit-strip",children:[Array.from({length:bn},(h,m)=>{const v=f[m];return d.jsx(i6,{$empty:!v,"data-testid":"visit-slot",children:v?gn(v):"·"},m)}),d.jsx("strong",{"data-testid":"visit-total",children:Mx(i,o,s)}),c&&d.jsx(kx,{$tone:"bust","data-testid":"visit-bust",children:"BUST"})]})},T4=({session:i,darts:o})=>{const c=xa(i).cricket,f=c.players.length===1,h=jx(i.id,f),m=c.state.winner,v=f&&m!==null?Nw(o,h):null;return d.jsxs(d.Fragment,{children:[d.jsx(Ou,{"data-testid":"cricket-winner",children:m===null?"Game ended":f?`Closed out in ${lt(o,"dart")}`:j4(c.players[m],m)}),v&&d.jsx(Zt,{"data-testid":"cricket-best",children:v})]})},A4=({session:i,pictures:o,onUndo:s,onNew:c,menu:f})=>{const h=xa(i),m=h.cricket,v=[...i.ends].filter(U=>U.arrows.length>0).sort((U,D)=>U.endNumber-D.endNumber),y=v.reduce((U,D)=>U+D.arrows.length,0),x=v.find(U=>h.outcomes.get(U.id)?.checkout),b=!!m&&m.players.length>1,E=Y6(v,o,U=>{const D=h.outcomes.get(U.id);return H6({number:U.endNumber,player:b?m.players[D?.player??0]:void 0,darts:U.arrows.map(gn),result:Mx(U,D,!!m),notes:[...D?.bust?["bust"]:[],...D?.checkout?["checkout"]:[]]})}),z=tx(E),[T,A]=w.useState(null);return d.jsxs(n6,{children:[d.jsx(pa,{"data-testid":"darts-summary",children:d.jsxs(mn,{children:[d.jsxs("div",{children:[m?d.jsx(T4,{session:i,darts:y}):d.jsx(Ou,{children:h.finished?d.jsx("span",{"data-testid":"leg-won",children:"Leg won!"}):"Session complete"}),d.jsxs(Zt,{"data-testid":"summary-game",children:[so(h.config)," · ",lt(v.length,"visit")," ·"," ",lt(y,"dart"),x&&` · checkout ${h.outcomes.get(x.id).scored}`]}),!m&&d.jsxs(Zt,{"data-testid":"summary-average",children:["3-dart average ",z4(i)]})]}),f]})}),m&&d.jsx(pa,{style:{maxWidth:520},children:d.jsx(zx,{state:m.state,players:m.players,current:m.state.winner,totals:!0,testId:"cricket-final"})}),d.jsx(pa,{children:d.jsx(a4,{children:E.map(({visit:U,photos:D})=>{const _=h.outcomes.get(U.id),O=_?.player??0;return d.jsxs(n4,{"data-testid":"summary-visit",children:[d.jsxs(Zt,{children:["Visit ",U.endNumber]}),b&&d.jsx("strong",{style:{color:gt(O)},children:m.players[O]}),d.jsx(iu,{visit:U,outcome:_,cricket:!!m}),_?.checkout&&d.jsx(kx,{$tone:"win",children:"Checkout"}),d.jsx(i4,{photos:D,onOpen:B=>A(ax(z,B.key)),testId:"visit-picture"})]},U.id)})})}),T!==null&&z.length>0&&d.jsx(lx,{photos:z,index:Math.min(T,z.length-1),onIndexChange:A,onClose:()=>A(null)}),d.jsxs(Tx,{children:[h.finished&&d.jsx(da,{onClick:s,"data-testid":"summary-undo",children:"Undo last dart"}),d.jsx(da,{$variant:"primary",onClick:c,"data-testid":"darts-new-game",children:"New game"})]})]})},R4=()=>d.jsxs(d.Fragment,{children:[d.jsx(a6,{}),d.jsx(M4,{})]}),M4=()=>{const{session:i,isLoading:o,error:s,startGame:c,throwDart:f,undo:h,editLastDart:m,finishSession:v,newSession:y}=_6(),[x,b]=w.useState(!1),[E,z]=w.useState(!1),[T,A]=w.useState(!1),[U,D]=w.useState(!1),[_,O]=w.useState(!1),[B,X]=w.useState(S4),[Q,q]=w.useState(null),[V,ae]=w.useState(!1),ee=w.useRef(null),F=w.useMemo(()=>xa(i),[i]),le=oo(i),te=le?.end,ue=F.cricket,He=ue?.players.length===1,Ye=ue?ue.turn+1:F.next?F.next.endNumber:(te?.endNumber??0)+1,$=i?.id??null,G=le?.arrow.dart?.aim;w.useEffect(()=>{G&&i?.game?.mode!=="cricket"&&X(G)},[$]);const K=jx($,He&&!i?.isComplete),re=B6(Nu),{pictures:he,refresh:Oe}=L6($),{uploadEndPicture:ze}=y2($??"",te?.id??""),fe=!!ue&&!He&&!!le&&F.dartsLeft===bn,Ne=w.useMemo(()=>(te?.arrows??[]).map(qe=>({id:qe.id,x:qe.x,y:qe.y,label:gn(qe)})),[te]),rt=d.jsx(E4,{onMenu:()=>A(!0),onStats:()=>D(!0)}),Ut=i&&!i.isComplete?i.arrowCount:0,Ka=d.jsxs(d.Fragment,{children:[T&&d.jsx(Fw,{onClose:()=>A(!1)}),U&&d.jsx(y6,{onClose:()=>D(!1)}),_&&d.jsx($6,{current:i?.isComplete?{mode:"practice"}:F.config,dartsInProgress:Ut,onClose:()=>O(!1),onStart:qe=>{O(!1),c(qe)}})]});if(o)return d.jsx(ox,{title:"Loading Darts...",showSpinner:!0});if(i?.isComplete)return d.jsxs(d.Fragment,{children:[d.jsx(A4,{session:i,pictures:he,onUndo:h,onNew:y,menu:rt}),Ka]});const ba=F.config.mode==="practice",_t=i?.arrowCount??0,Ja=ue?.aimKey??"",ya=Q&&Q.key===Ja?Q.bed:null,va=F.x01?F.x01.aim:ue?ya??ue.aim:B,Sn=te?he.get(te.id)?.length??0:0,bt=ue?.current??0,Ol=ue?.players[bt]??"",zn=te?F.outcomes.get(te.id)?.player??0:0,ot=ue?.players[zn]??"",En=ue&&!He?k4(ot,zn):null,Nl=async qe=>{const Pa=qe.target.files?.[0];if(qe.target.value="",!(!Pa||!te)){ae(!0);try{await ze(Pa),await Oe()}finally{ae(!1)}}},wi=d.jsx(uw,{darts:Ne,aim:va,dartsDimmed:fe,onThrow:(qe,Pa)=>f(qe,Pa,ba?{bed:B}:ya?{bed:ya,key:Ja}:null)}),jn=d.jsxs(da,{onClick:()=>z(!0),"data-testid":"aim-button",children:["Aiming at ",d.jsx("span",{"data-testid":"aim-label",children:fa(va)})," ▾"]});return d.jsxs(K6,{children:[d.jsx(Z6,{$cricket:!!ue}),d.jsxs(J6,{"data-testid":"game-header",children:[d.jsx(pa,{children:d.jsxs(W6,{children:[d.jsxs(F6,{children:[d.jsx(Ou,{children:d.jsxs(l4,{onClick:()=>O(!0),title:"Change game","aria-label":`Change game (${so(F.config)})`,"data-testid":"darts-game-button",children:[d.jsx("span",{className:"name","data-testid":"game-name",children:so(F.config)}),d.jsx("span",{className:"chevron","aria-hidden":!0,children:"▾"})]})}),d.jsxs(Zt,{children:[d.jsxs("span",{className:"nowrap",children:["Visit ",d.jsx("span",{"data-testid":"visit-number",children:Ye})]}),ue&&!He&&d.jsxs(d.Fragment,{children:[" · ",d.jsxs("span",{className:"nowrap",children:["Round"," ",Math.floor(ue.turn/ue.players.length)+1]})]})]})]}),rt]})}),F.x01?d.jsx(pa,{"data-testid":"scoreboard",children:d.jsxs(mn,{children:[d.jsxs("div",{children:[d.jsx(Zt,{children:"Remaining"}),d.jsx(X6,{"data-testid":"remaining",children:F.x01.remaining})]}),d.jsxs("div",{style:{textAlign:"right"},children:[F.x01.state.opened?F.x01.checkout?d.jsxs(s0,{"data-testid":"checkout-hint",children:["Checkout: ",F.x01.checkout.map(fa).join(" ")]}):null:d.jsx(s0,{"data-testid":"double-in-note",children:"Double in: hit a double to start"}),d.jsxs(Zt,{children:["Aiming at"," ",d.jsx("span",{"data-testid":"x01-aim",children:fa(F.x01.aim)})]})]})]})}):ue?d.jsxs(c4,{"data-testid":"cricket-turn-card",style:{borderColor:gt(bt)},children:[d.jsxs(mn,{children:[He?d.jsxs(f0,{style:{color:Fe},children:[d.jsx("span",{"data-testid":"cricket-solo-darts",children:lt(_t,"dart")}),typeof K=="number"&&d.jsxs(Zt,{as:"span","data-testid":"cricket-solo-best",children:[" ","Best ",K]})]}):d.jsx(f0,{"data-testid":"cricket-turn",style:{color:gt(bt)},children:p0(Ol,bt)}),d.jsxs(o4,{onClick:()=>z(!0),title:"Where you are aiming","data-testid":"aim-button",children:["Aim ",d.jsx("span",{"data-testid":"aim-label",children:fa(va)})," ▾"]})]}),d.jsxs(mn,{style:{marginTop:6},children:[d.jsx(r4,{"data-testid":"last-dart",children:le?gn(le.arrow):"–"}),fe&&te?d.jsxs(s4,{"data-testid":"previous-visit","data-player":zn,children:[d.jsxs("strong",{"data-testid":"previous-visit-player",style:{color:gt(zn)},children:[ot,":"]})," ",d.jsx("span",{"data-testid":"previous-visit-darts",children:te.arrows.map(gn).join(" · ")})," · ",Rx(F.outcomes.get(te.id))]}):d.jsx(iu,{visit:te,outcome:te?F.outcomes.get(te.id):void 0,cricket:!0})]})]}):d.jsx(pa,{children:d.jsxs(mn,{children:[d.jsx(P6,{children:"Free practice: tap where each dart landed"}),jn]})}),!ue&&d.jsx(pa,{children:d.jsxs(mn,{children:[d.jsx(q6,{"data-testid":"last-dart",children:le?gn(le.arrow):"–"}),d.jsx(iu,{visit:te,outcome:te?F.outcomes.get(te.id):void 0})]})})]}),ue?d.jsxs(g4,{style:{"--score-cols":ue.players.length},children:[d.jsx(y4,{"data-testid":"cricket-scoreboard-card",children:d.jsx(zx,{state:ue.state,players:ue.players,current:bt,rows:re})}),d.jsxs(b4,{"data-testid":"dartboard-area",children:[wi,fe&&d.jsx(w4,{style:{background:gt(bt)},"data-testid":"turn-flash",children:p0(Ol,bt)},`${bt}:${Ye}`)]})]}):d.jsx(I6,{"data-testid":"dartboard-area",children:wi}),d.jsx("span",{hidden:!0,"data-testid":"darts-thrown","data-count":_t,"data-session":$??""}),d.jsxs(e4,{"data-testid":"action-bar",children:[s&&d.jsx(t4,{role:"alert",children:s}),d.jsxs(Tx,{children:[d.jsx(da,{onClick:h,disabled:!le,"data-testid":"darts-undo",children:"Undo"}),d.jsxs(da,{onClick:()=>b(!0),disabled:!le,title:`Correct ${En??"the"} last dart`,"aria-label":"Edit last dart","data-testid":"darts-edit-last",children:[d.jsx("span",{className:"long",children:"Edit last dart"}),d.jsx("span",{className:"short",children:"Edit dart"})]}),d.jsxs(da,{onClick:()=>ee.current?.click(),disabled:!te||V,title:`Take a picture of ${En??"this"} visit`,"aria-label":`Take a picture of ${En??"this"} visit`,"data-testid":"visit-photo-button",children:["📷",Sn>0&&d.jsxs("span",{"data-testid":"visit-photo-count",children:[" ",Sn]})]}),d.jsx(da,{$variant:"danger",onClick:v,disabled:_t===0,"aria-label":ba?"Finish session":"End game","data-testid":"darts-finish-session",children:ba?d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"long",children:"Finish session"}),d.jsx("span",{className:"short",children:"Finish"})]}):"End game"})]})]}),d.jsx("input",{ref:ee,type:"file",accept:"image/jpeg,image/png,image/webp",capture:"environment",style:{display:"none"},onChange:Nl,"data-testid":"visit-photo-input"}),Ka,x&&le&&d.jsx(l0,{title:`Correct ${En??"the"} last dart (${gn(le.arrow)})`,initial:Al(le.arrow),allowMiss:!0,testId:"edit-dart-picker",onClose:()=>b(!1),onPick:qe=>{b(!1),m(qe)}}),E&&d.jsx(l0,{title:"Aiming at",initial:va,testId:"aim-picker",onClose:()=>z(!1),onPick:qe=>{z(!1),ue?q({key:Ja,bed:qe}):X(qe)}})]})},h0=su`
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
`,D4=u.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function C4(){const{isInitialized:i,isLoading:o}=gu(),[s,c]=w.useState({message:"",isVisible:!1});w.useEffect(()=>{const h=m=>{c({message:m.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",h),()=>window.removeEventListener("profileSaveSuccess",h)},[]);const f=()=>{c(h=>({...h,isVisible:!1}))};return!i||o?d.jsxs(d.Fragment,{children:[d.jsx(h0,{}),d.jsx(ox,{title:"Loading Darts...",showSpinner:!0})]}):d.jsxs(D4,{children:[d.jsx(h0,{}),d.jsx(tw,{}),d.jsx(x2,{}),d.jsxs(u1,{children:[d.jsx(Kc,{path:"/",element:d.jsx(R4,{})}),d.jsx(Kc,{path:"*",element:d.jsx(s1,{to:"/",replace:!0})})]}),d.jsx(ew,{message:s.message,isVisible:s.isVisible,onClose:f,duration:1e3})]})}function O4(){return d.jsx(nw,{children:d.jsx(C4,{})})}const lu="/darts/";Qa().catch(i=>{});Iy();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${lu}sw.js`,{scope:lu}).then(i=>{}).catch(i=>{})});yb.createRoot(document.getElementById("root")).render(d.jsx(w.StrictMode,{children:d.jsx(O1,{basename:lu.replace(/\/$/,"")||void 0,children:d.jsx(O4,{})})}));export{B4 as i};
