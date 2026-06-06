(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Ph={exports:{}},tl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function Dy(){if(x_)return tl;x_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:c}}return tl.Fragment=t,tl.jsx=i,tl.jsxs=i,tl}var S_;function Ny(){return S_||(S_=1,Ph.exports=Dy()),Ph.exports}var St=Ny(),Ih={exports:{}},el={},zh={exports:{}},Bh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function Uy(){return y_||(y_=1,(function(r){function t(L,z){var nt=L.length;L.push(z);t:for(;0<nt;){var vt=nt-1>>>1,Tt=L[vt];if(0<l(Tt,z))L[vt]=z,L[nt]=Tt,nt=vt;else break t}}function i(L){return L.length===0?null:L[0]}function s(L){if(L.length===0)return null;var z=L[0],nt=L.pop();if(nt!==z){L[0]=nt;t:for(var vt=0,Tt=L.length,O=Tt>>>1;vt<O;){var Q=2*(vt+1)-1,Mt=L[Q],Nt=Q+1,Ot=L[Nt];if(0>l(Mt,nt))Nt<Tt&&0>l(Ot,Mt)?(L[vt]=Ot,L[Nt]=nt,vt=Nt):(L[vt]=Mt,L[Q]=nt,vt=Q);else if(Nt<Tt&&0>l(Ot,nt))L[vt]=Ot,L[Nt]=nt,vt=Nt;else break t}}return z}function l(L,z){var nt=L.sortIndex-z.sortIndex;return nt!==0?nt:L.id-z.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var m=[],p=[],v=1,S=null,g=3,M=!1,b=!1,R=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function U(L){for(var z=i(p);z!==null;){if(z.callback===null)s(p);else if(z.startTime<=L)s(p),z.sortIndex=z.expirationTime,t(m,z);else break;z=i(p)}}function V(L){if(R=!1,U(L),!b)if(i(m)!==null)b=!0,P||(P=!0,$());else{var z=i(p);z!==null&&Y(V,z.startTime-L)}}var P=!1,B=-1,T=5,I=-1;function K(){return y?!0:!(r.unstable_now()-I<T)}function G(){if(y=!1,P){var L=r.unstable_now();I=L;var z=!0;try{t:{b=!1,R&&(R=!1,w(B),B=-1),M=!0;var nt=g;try{e:{for(U(L),S=i(m);S!==null&&!(S.expirationTime>L&&K());){var vt=S.callback;if(typeof vt=="function"){S.callback=null,g=S.priorityLevel;var Tt=vt(S.expirationTime<=L);if(L=r.unstable_now(),typeof Tt=="function"){S.callback=Tt,U(L),z=!0;break e}S===i(m)&&s(m),U(L)}else s(m);S=i(m)}if(S!==null)z=!0;else{var O=i(p);O!==null&&Y(V,O.startTime-L),z=!1}}break t}finally{S=null,g=nt,M=!1}z=void 0}}finally{z?$():P=!1}}}var $;if(typeof N=="function")$=function(){N(G)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,gt=ft.port2;ft.port1.onmessage=G,$=function(){gt.postMessage(null)}}else $=function(){x(G,0)};function Y(L,z){B=x(function(){L(r.unstable_now())},z)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(L){L.callback=null},r.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<L?Math.floor(1e3/L):5},r.unstable_getCurrentPriorityLevel=function(){return g},r.unstable_next=function(L){switch(g){case 1:case 2:case 3:var z=3;break;default:z=g}var nt=g;g=z;try{return L()}finally{g=nt}},r.unstable_requestPaint=function(){y=!0},r.unstable_runWithPriority=function(L,z){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var nt=g;g=L;try{return z()}finally{g=nt}},r.unstable_scheduleCallback=function(L,z,nt){var vt=r.unstable_now();switch(typeof nt=="object"&&nt!==null?(nt=nt.delay,nt=typeof nt=="number"&&0<nt?vt+nt:vt):nt=vt,L){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=nt+Tt,L={id:v++,callback:z,priorityLevel:L,startTime:nt,expirationTime:Tt,sortIndex:-1},nt>vt?(L.sortIndex=nt,t(p,L),i(m)===null&&L===i(p)&&(R?(w(B),B=-1):R=!0,Y(V,nt-vt))):(L.sortIndex=Tt,t(m,L),b||M||(b=!0,P||(P=!0,$()))),L},r.unstable_shouldYield=K,r.unstable_wrapCallback=function(L){var z=g;return function(){var nt=g;g=z;try{return L.apply(this,arguments)}finally{g=nt}}}})(Bh)),Bh}var M_;function Ly(){return M_||(M_=1,zh.exports=Uy()),zh.exports}var Fh={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function Oy(){if(E_)return de;E_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),g=Symbol.iterator;function M(O){return O===null||typeof O!="object"?null:(O=g&&O[g]||O["@@iterator"],typeof O=="function"?O:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,y={};function x(O,Q,Mt){this.props=O,this.context=Q,this.refs=y,this.updater=Mt||b}x.prototype.isReactComponent={},x.prototype.setState=function(O,Q){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,Q,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function w(){}w.prototype=x.prototype;function N(O,Q,Mt){this.props=O,this.context=Q,this.refs=y,this.updater=Mt||b}var U=N.prototype=new w;U.constructor=N,R(U,x.prototype),U.isPureReactComponent=!0;var V=Array.isArray;function P(){}var B={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function I(O,Q,Mt){var Nt=Mt.ref;return{$$typeof:r,type:O,key:Q,ref:Nt!==void 0?Nt:null,props:Mt}}function K(O,Q){return I(O.type,Q,O.props)}function G(O){return typeof O=="object"&&O!==null&&O.$$typeof===r}function $(O){var Q={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Mt){return Q[Mt]})}var ft=/\/+/g;function gt(O,Q){return typeof O=="object"&&O!==null&&O.key!=null?$(""+O.key):Q.toString(36)}function Y(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(P,P):(O.status="pending",O.then(function(Q){O.status==="pending"&&(O.status="fulfilled",O.value=Q)},function(Q){O.status==="pending"&&(O.status="rejected",O.reason=Q)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function L(O,Q,Mt,Nt,Ot){var ot=typeof O;(ot==="undefined"||ot==="boolean")&&(O=null);var bt=!1;if(O===null)bt=!0;else switch(ot){case"bigint":case"string":case"number":bt=!0;break;case"object":switch(O.$$typeof){case r:case t:bt=!0;break;case v:return bt=O._init,L(bt(O._payload),Q,Mt,Nt,Ot)}}if(bt)return Ot=Ot(O),bt=Nt===""?"."+gt(O,0):Nt,V(Ot)?(Mt="",bt!=null&&(Mt=bt.replace(ft,"$&/")+"/"),L(Ot,Q,Mt,"",function(re){return re})):Ot!=null&&(G(Ot)&&(Ot=K(Ot,Mt+(Ot.key==null||O&&O.key===Ot.key?"":(""+Ot.key).replace(ft,"$&/")+"/")+bt)),Q.push(Ot)),1;bt=0;var Rt=Nt===""?".":Nt+":";if(V(O))for(var qt=0;qt<O.length;qt++)Nt=O[qt],ot=Rt+gt(Nt,qt),bt+=L(Nt,Q,Mt,ot,Ot);else if(qt=M(O),typeof qt=="function")for(O=qt.call(O),qt=0;!(Nt=O.next()).done;)Nt=Nt.value,ot=Rt+gt(Nt,qt++),bt+=L(Nt,Q,Mt,ot,Ot);else if(ot==="object"){if(typeof O.then=="function")return L(Y(O),Q,Mt,Nt,Ot);throw Q=String(O),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return bt}function z(O,Q,Mt){if(O==null)return O;var Nt=[],Ot=0;return L(O,Nt,"","",function(ot){return Q.call(Mt,ot,Ot++)}),Nt}function nt(O){if(O._status===-1){var Q=O._result;Q=Q(),Q.then(function(Mt){(O._status===0||O._status===-1)&&(O._status=1,O._result=Mt)},function(Mt){(O._status===0||O._status===-1)&&(O._status=2,O._result=Mt)}),O._status===-1&&(O._status=0,O._result=Q)}if(O._status===1)return O._result.default;throw O._result}var vt=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)},Tt={map:z,forEach:function(O,Q,Mt){z(O,function(){Q.apply(this,arguments)},Mt)},count:function(O){var Q=0;return z(O,function(){Q++}),Q},toArray:function(O){return z(O,function(Q){return Q})||[]},only:function(O){if(!G(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return de.Activity=S,de.Children=Tt,de.Component=x,de.Fragment=i,de.Profiler=l,de.PureComponent=N,de.StrictMode=s,de.Suspense=m,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,de.__COMPILER_RUNTIME={__proto__:null,c:function(O){return B.H.useMemoCache(O)}},de.cache=function(O){return function(){return O.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(O,Q,Mt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Nt=R({},O.props),Ot=O.key;if(Q!=null)for(ot in Q.key!==void 0&&(Ot=""+Q.key),Q)!T.call(Q,ot)||ot==="key"||ot==="__self"||ot==="__source"||ot==="ref"&&Q.ref===void 0||(Nt[ot]=Q[ot]);var ot=arguments.length-2;if(ot===1)Nt.children=Mt;else if(1<ot){for(var bt=Array(ot),Rt=0;Rt<ot;Rt++)bt[Rt]=arguments[Rt+2];Nt.children=bt}return I(O.type,Ot,Nt)},de.createContext=function(O){return O={$$typeof:h,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},de.createElement=function(O,Q,Mt){var Nt,Ot={},ot=null;if(Q!=null)for(Nt in Q.key!==void 0&&(ot=""+Q.key),Q)T.call(Q,Nt)&&Nt!=="key"&&Nt!=="__self"&&Nt!=="__source"&&(Ot[Nt]=Q[Nt]);var bt=arguments.length-2;if(bt===1)Ot.children=Mt;else if(1<bt){for(var Rt=Array(bt),qt=0;qt<bt;qt++)Rt[qt]=arguments[qt+2];Ot.children=Rt}if(O&&O.defaultProps)for(Nt in bt=O.defaultProps,bt)Ot[Nt]===void 0&&(Ot[Nt]=bt[Nt]);return I(O,ot,Ot)},de.createRef=function(){return{current:null}},de.forwardRef=function(O){return{$$typeof:d,render:O}},de.isValidElement=G,de.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:nt}},de.memo=function(O,Q){return{$$typeof:p,type:O,compare:Q===void 0?null:Q}},de.startTransition=function(O){var Q=B.T,Mt={};B.T=Mt;try{var Nt=O(),Ot=B.S;Ot!==null&&Ot(Mt,Nt),typeof Nt=="object"&&Nt!==null&&typeof Nt.then=="function"&&Nt.then(P,vt)}catch(ot){vt(ot)}finally{Q!==null&&Mt.types!==null&&(Q.types=Mt.types),B.T=Q}},de.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},de.use=function(O){return B.H.use(O)},de.useActionState=function(O,Q,Mt){return B.H.useActionState(O,Q,Mt)},de.useCallback=function(O,Q){return B.H.useCallback(O,Q)},de.useContext=function(O){return B.H.useContext(O)},de.useDebugValue=function(){},de.useDeferredValue=function(O,Q){return B.H.useDeferredValue(O,Q)},de.useEffect=function(O,Q){return B.H.useEffect(O,Q)},de.useEffectEvent=function(O){return B.H.useEffectEvent(O)},de.useId=function(){return B.H.useId()},de.useImperativeHandle=function(O,Q,Mt){return B.H.useImperativeHandle(O,Q,Mt)},de.useInsertionEffect=function(O,Q){return B.H.useInsertionEffect(O,Q)},de.useLayoutEffect=function(O,Q){return B.H.useLayoutEffect(O,Q)},de.useMemo=function(O,Q){return B.H.useMemo(O,Q)},de.useOptimistic=function(O,Q){return B.H.useOptimistic(O,Q)},de.useReducer=function(O,Q,Mt){return B.H.useReducer(O,Q,Mt)},de.useRef=function(O){return B.H.useRef(O)},de.useState=function(O){return B.H.useState(O)},de.useSyncExternalStore=function(O,Q,Mt){return B.H.useSyncExternalStore(O,Q,Mt)},de.useTransition=function(){return B.H.useTransition()},de.version="19.2.7",de}var b_;function gp(){return b_||(b_=1,Fh.exports=Oy()),Fh.exports}var Gh={exports:{}},Jn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function Py(){if(T_)return Jn;T_=1;var r=gp();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:""+S,children:m,containerInfo:p,implementation:v}}var h=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Jn.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,v)},Jn.flushSync=function(m){var p=h.T,v=s.p;try{if(h.T=null,s.p=2,m)return m()}finally{h.T=p,s.p=v,s.d.f()}},Jn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},Jn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Jn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,S=d(v,p.crossOrigin),g=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:g,fetchPriority:M}):v==="script"&&s.d.X(m,{crossOrigin:S,integrity:g,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Jn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},Jn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,S=d(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Jn.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=d(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},Jn.requestFormReset=function(m){s.d.r(m)},Jn.unstable_batchedUpdates=function(m,p){return m(p)},Jn.useFormState=function(m,p,v){return h.H.useFormState(m,p,v)},Jn.useFormStatus=function(){return h.H.useHostTransitionStatus()},Jn.version="19.2.7",Jn}var A_;function Iy(){if(A_)return Gh.exports;A_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Gh.exports=Py(),Gh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R_;function zy(){if(R_)return el;R_=1;var r=Ly(),t=gp(),i=Iy();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===o)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var _=!1,C=u.child;C;){if(C===a){_=!0,a=u,o=f;break}if(C===o){_=!0,o=u,a=f;break}C=C.sibling}if(!_){for(C=f.child;C;){if(C===a){_=!0,a=f,o=u;break}if(C===o){_=!0,o=f,a=u;break}C=C.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}var S=Object.assign,g=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),N=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),K=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var ft=Symbol.for("react.client.reference");function gt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ft?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case x:return"Profiler";case y:return"StrictMode";case V:return"Suspense";case P:return"SuspenseList";case I:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case b:return"Portal";case N:return e.displayName||"Context";case w:return(e._context.displayName||"Context")+".Consumer";case U:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return n=e.displayName||null,n!==null?n:gt(e.type)||"Memo";case T:n=e._payload,e=e._init;try{return gt(e(n))}catch{}}return null}var Y=Array.isArray,L=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,nt={pending:!1,data:null,method:null,action:null},vt=[],Tt=-1;function O(e){return{current:e}}function Q(e){0>Tt||(e.current=vt[Tt],vt[Tt]=null,Tt--)}function Mt(e,n){Tt++,vt[Tt]=e.current,e.current=n}var Nt=O(null),Ot=O(null),ot=O(null),bt=O(null);function Rt(e,n){switch(Mt(ot,n),Mt(Ot,e),Mt(Nt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Vg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Vg(n),e=kg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Q(Nt),Mt(Nt,e)}function qt(){Q(Nt),Q(Ot),Q(ot)}function re(e){e.memoizedState!==null&&Mt(bt,e);var n=Nt.current,a=kg(n,e.type);n!==a&&(Mt(Ot,e),Mt(Nt,a))}function ie(e){Ot.current===e&&(Q(Nt),Q(Ot)),bt.current===e&&(Q(bt),Ko._currentValue=nt)}var Ge,me;function Se(e){if(Ge===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ge=n&&n[1]||"",me=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ge+e+me}var He=!1;function fe(e,n){if(!e||He)return"";He=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var yt=function(){throw Error()};if(Object.defineProperty(yt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(yt,[])}catch(ct){var lt=ct}Reflect.construct(e,[],yt)}else{try{yt.call()}catch(ct){lt=ct}e.call(yt.prototype)}}else{try{throw Error()}catch(ct){lt=ct}(yt=e())&&typeof yt.catch=="function"&&yt.catch(function(){})}}catch(ct){if(ct&&lt&&typeof ct.stack=="string")return[ct.stack,lt.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),_=f[0],C=f[1];if(_&&C){var F=_.split(`
`),at=C.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<at.length&&!at[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===at.length)for(o=F.length-1,u=at.length-1;1<=o&&0<=u&&F[o]!==at[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==at[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==at[u]){var mt=`
`+F[o].replace(" at new "," at ");return e.displayName&&mt.includes("<anonymous>")&&(mt=mt.replace("<anonymous>",e.displayName)),mt}while(1<=o&&0<=u);break}}}finally{He=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Se(a):""}function ln(e,n){switch(e.tag){case 26:case 27:case 5:return Se(e.type);case 16:return Se("Lazy");case 13:return e.child!==n&&n!==null?Se("Suspense Fallback"):Se("Suspense");case 19:return Se("SuspenseList");case 0:case 15:return fe(e.type,!1);case 11:return fe(e.type.render,!1);case 1:return fe(e.type,!0);case 31:return Se("Activity");default:return""}}function We(e){try{var n="",a=null;do n+=ln(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Sn=Object.prototype.hasOwnProperty,X=r.unstable_scheduleCallback,qe=r.unstable_cancelCallback,Ee=r.unstable_shouldYield,Ie=r.unstable_requestPaint,Dt=r.unstable_now,Ye=r.unstable_getCurrentPriorityLevel,D=r.unstable_ImmediatePriority,E=r.unstable_UserBlockingPriority,Z=r.unstable_NormalPriority,_t=r.unstable_LowPriority,At=r.unstable_IdlePriority,Ut=r.log,zt=r.unstable_setDisableYieldValue,ut=null,ht=null;function Ft(e){if(typeof Ut=="function"&&zt(e),ht&&typeof ht.setStrictMode=="function")try{ht.setStrictMode(ut,e)}catch{}}var Gt=Math.clz32?Math.clz32:he,Pt=Math.log,Lt=Math.LN2;function he(e){return e>>>=0,e===0?32:31-(Pt(e)/Lt|0)|0}var le=256,ye=262144,H=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function dt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var C=o&134217727;return C!==0?(o=C&~f,o!==0?u=Ct(o):(_&=C,_!==0?u=Ct(_):a||(a=C&~e,a!==0&&(u=Ct(a))))):(C=o&~f,C!==0?u=Ct(C):_!==0?u=Ct(_):a||(a=o&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Xt(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Bt(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Et(){var e=H;return H<<=1,(H&62914560)===0&&(H=4194304),e}function Qt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function ce(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function cn(e,n,a,o,u,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var C=e.entanglements,F=e.expirationTimes,at=e.hiddenUpdates;for(a=_&~a;0<a;){var mt=31-Gt(a),yt=1<<mt;C[mt]=0,F[mt]=-1;var lt=at[mt];if(lt!==null)for(at[mt]=null,mt=0;mt<lt.length;mt++){var ct=lt[mt];ct!==null&&(ct.lane&=-536870913)}a&=~yt}o!==0&&Pe(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function Pe(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Gt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Vt(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Gt(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Zn(e,n){var a=n&-n;return a=(a&42)!==0?1:Gi(a),(a&(e.suspendedLanes|n))!==0?0:a}function Gi(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ga(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Wa(){var e=z.p;return e!==0?e:(e=window.event,e===void 0?32:h_(e.type))}function qa(e,n){var a=z.p;try{return z.p=e,n()}finally{z.p=a}}var J=Math.random().toString(36).slice(2),pt="__reactFiber$"+J,It="__reactProps$"+J,wt="__reactContainer$"+J,et="__reactEvents$"+J,Ht="__reactListeners$"+J,Zt="__reactHandles$"+J,we="__reactResources$"+J,Ve="__reactMarker$"+J;function Ln(e){delete e[pt],delete e[It],delete e[et],delete e[Ht],delete e[Zt]}function Gn(e){var n=e[pt];if(n)return n;for(var a=e.parentNode;a;){if(n=a[wt]||a[pt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Kg(e);e!==null;){if(a=e[pt])return a;e=Kg(e)}return n}e=a,a=e.parentNode}return null}function On(e){if(e=e[pt]||e[wt]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Pn(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Kn(e){var n=e[we];return n||(n=e[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function je(e){e[Ve]=!0}var sr=new Set,A={};function q(e,n){rt(e,n),rt(e+"Capture",n)}function rt(e,n){for(A[e]=n,e=0;e<n.length;e++)sr.add(n[e])}var tt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),st={},Wt={};function Kt(e){return Sn.call(Wt,e)?!0:Sn.call(st,e)?!1:tt.test(e)?Wt[e]=!0:(st[e]=!0,!1)}function kt(e,n,a){if(Kt(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function $t(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function Jt(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}function ae(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ge(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ne(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ze(e){if(!e._valueTracker){var n=ge(e)?"checked":"value";e._valueTracker=ne(e,n,""+e[n])}}function mn(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=ge(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function un(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ze=/[\n"\\]/g;function Ke(e){return e.replace(Ze,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function jt(e,n,a,o,u,f,_,C){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ae(n)):e.value!==""+ae(n)&&(e.value=""+ae(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?Te(e,_,ae(n)):a!=null?Te(e,_,ae(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+ae(C):e.removeAttribute("name")}function Qn(e,n,a,o,u,f,_,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ze(e);return}a=a!=null?""+ae(a):"",n=n!=null?""+ae(n):a,C||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=C?e.checked:!!o,e.defaultChecked=!!o,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),ze(e)}function Te(e,n,a){n==="number"&&un(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function In(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+ae(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function mi(e,n,a){if(n!=null&&(n=""+ae(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ae(a):""}function Hi(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Y(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ae(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),ze(e)}function gi(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Qe=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gn(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Qe.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Vi(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&gn(e,u,o)}else for(var f in n)n.hasOwnProperty(f)&&gn(e,f,n[f])}function Xe(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ta=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ya=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cs(e){return Ya.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function _a(){}var Nu=null;function Uu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rr=null,or=null;function Hp(e){var n=On(e);if(n&&(e=n.stateNode)){var a=e[It]||null;t:switch(e=n.stateNode,n.type){case"input":if(jt(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ke(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[It]||null;if(!u)throw Error(s(90));jt(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&mn(o)}break t;case"textarea":mi(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&In(e,!!a.multiple,n,!1)}}}var Lu=!1;function Vp(e,n,a){if(Lu)return e(n,a);Lu=!0;try{var o=e(n);return o}finally{if(Lu=!1,(rr!==null||or!==null)&&(uc(),rr&&(n=rr,e=or,or=rr=null,Hp(n),e)))for(n=0;n<e.length;n++)Hp(e[n])}}function ho(e,n){var a=e.stateNode;if(a===null)return null;var o=a[It]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ou=!1;if(va)try{var po={};Object.defineProperty(po,"passive",{get:function(){Ou=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{Ou=!1}var ja=null,Pu=null,bl=null;function kp(){if(bl)return bl;var e,n=Pu,a=n.length,o,u="value"in ja?ja.value:ja.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var _=a-e;for(o=1;o<=_&&n[a-o]===u[f-o];o++);return bl=u.slice(e,1<o?1-o:void 0)}function Tl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Al(){return!0}function Xp(){return!1}function oi(e){function n(a,o,u,f,_){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(a=e[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Al:Xp,this.isPropagationStopped=Xp,this}return S(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),n}var ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rl=oi(ws),mo=S({},ws,{view:0,detail:0}),Cx=oi(mo),Iu,zu,go,Cl=S({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==go&&(go&&e.type==="mousemove"?(Iu=e.screenX-go.screenX,zu=e.screenY-go.screenY):zu=Iu=0,go=e),Iu)},movementY:function(e){return"movementY"in e?e.movementY:zu}}),Wp=oi(Cl),wx=S({},Cl,{dataTransfer:0}),Dx=oi(wx),Nx=S({},mo,{relatedTarget:0}),Bu=oi(Nx),Ux=S({},ws,{animationName:0,elapsedTime:0,pseudoElement:0}),Lx=oi(Ux),Ox=S({},ws,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Px=oi(Ox),Ix=S({},ws,{data:0}),qp=oi(Ix),zx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Fx[e])?!!n[e]:!1}function Fu(){return Gx}var Hx=S({},mo,{key:function(e){if(e.key){var n=zx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Tl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fu,charCode:function(e){return e.type==="keypress"?Tl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Tl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Vx=oi(Hx),kx=S({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yp=oi(kx),Xx=S({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fu}),Wx=oi(Xx),qx=S({},ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yx=oi(qx),jx=S({},Cl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Zx=oi(jx),Kx=S({},ws,{newState:0,oldState:0}),Qx=oi(Kx),Jx=[9,13,27,32],Gu=va&&"CompositionEvent"in window,_o=null;va&&"documentMode"in document&&(_o=document.documentMode);var $x=va&&"TextEvent"in window&&!_o,jp=va&&(!Gu||_o&&8<_o&&11>=_o),Zp=" ",Kp=!1;function Qp(e,n){switch(e){case"keyup":return Jx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var lr=!1;function tS(e,n){switch(e){case"compositionend":return Jp(n);case"keypress":return n.which!==32?null:(Kp=!0,Zp);case"textInput":return e=n.data,e===Zp&&Kp?null:e;default:return null}}function eS(e,n){if(lr)return e==="compositionend"||!Gu&&Qp(e,n)?(e=kp(),bl=Pu=ja=null,lr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return jp&&n.locale!=="ko"?null:n.data;default:return null}}var nS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $p(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!nS[e.type]:n==="textarea"}function tm(e,n,a,o){rr?or?or.push(o):or=[o]:rr=o,n=_c(n,"onChange"),0<n.length&&(a=new Rl("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var vo=null,xo=null;function iS(e){Ig(e,0)}function wl(e){var n=Pn(e);if(mn(n))return e}function em(e,n){if(e==="change")return n}var nm=!1;if(va){var Hu;if(va){var Vu="oninput"in document;if(!Vu){var im=document.createElement("div");im.setAttribute("oninput","return;"),Vu=typeof im.oninput=="function"}Hu=Vu}else Hu=!1;nm=Hu&&(!document.documentMode||9<document.documentMode)}function am(){vo&&(vo.detachEvent("onpropertychange",sm),xo=vo=null)}function sm(e){if(e.propertyName==="value"&&wl(xo)){var n=[];tm(n,xo,e,Uu(e)),Vp(iS,n)}}function aS(e,n,a){e==="focusin"?(am(),vo=n,xo=a,vo.attachEvent("onpropertychange",sm)):e==="focusout"&&am()}function sS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wl(xo)}function rS(e,n){if(e==="click")return wl(n)}function oS(e,n){if(e==="input"||e==="change")return wl(n)}function lS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var _i=typeof Object.is=="function"?Object.is:lS;function So(e,n){if(_i(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Sn.call(n,u)||!_i(e[u],n[u]))return!1}return!0}function rm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function om(e,n){var a=rm(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=rm(a)}}function lm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?lm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function cm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=un(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=un(e.document)}return n}function ku(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var cS=va&&"documentMode"in document&&11>=document.documentMode,cr=null,Xu=null,yo=null,Wu=!1;function um(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Wu||cr==null||cr!==un(o)||(o=cr,"selectionStart"in o&&ku(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),yo&&So(yo,o)||(yo=o,o=_c(Xu,"onSelect"),0<o.length&&(n=new Rl("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=cr)))}function Ds(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var ur={animationend:Ds("Animation","AnimationEnd"),animationiteration:Ds("Animation","AnimationIteration"),animationstart:Ds("Animation","AnimationStart"),transitionrun:Ds("Transition","TransitionRun"),transitionstart:Ds("Transition","TransitionStart"),transitioncancel:Ds("Transition","TransitionCancel"),transitionend:Ds("Transition","TransitionEnd")},qu={},fm={};va&&(fm=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function Ns(e){if(qu[e])return qu[e];if(!ur[e])return e;var n=ur[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in fm)return qu[e]=n[a];return e}var hm=Ns("animationend"),dm=Ns("animationiteration"),pm=Ns("animationstart"),uS=Ns("transitionrun"),fS=Ns("transitionstart"),hS=Ns("transitioncancel"),mm=Ns("transitionend"),gm=new Map,Yu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yu.push("scrollEnd");function ki(e,n){gm.set(e,n),q(n,[e])}var Dl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ri=[],fr=0,ju=0;function Nl(){for(var e=fr,n=ju=fr=0;n<e;){var a=Ri[n];Ri[n++]=null;var o=Ri[n];Ri[n++]=null;var u=Ri[n];Ri[n++]=null;var f=Ri[n];if(Ri[n++]=null,o!==null&&u!==null){var _=o.pending;_===null?u.next=u:(u.next=_.next,_.next=u),o.pending=u}f!==0&&_m(a,u,f)}}function Ul(e,n,a,o){Ri[fr++]=e,Ri[fr++]=n,Ri[fr++]=a,Ri[fr++]=o,ju|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Zu(e,n,a,o){return Ul(e,n,a,o),Ll(e)}function Us(e,n){return Ul(e,null,null,n),Ll(e)}function _m(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Gt(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function Ll(e){if(50<ko)throw ko=0,sh=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var hr={};function dS(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(e,n,a,o){return new dS(e,n,a,o)}function Ku(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xa(e,n){var a=e.alternate;return a===null?(a=vi(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function vm(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ol(e,n,a,o,u,f){var _=0;if(o=e,typeof e=="function")Ku(e)&&(_=1);else if(typeof e=="string")_=vy(e,a,Nt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case I:return e=vi(31,a,n,u),e.elementType=I,e.lanes=f,e;case R:return Ls(a.children,u,f,n);case y:_=8,u|=24;break;case x:return e=vi(12,a,n,u|2),e.elementType=x,e.lanes=f,e;case V:return e=vi(13,a,n,u),e.elementType=V,e.lanes=f,e;case P:return e=vi(19,a,n,u),e.elementType=P,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:_=10;break t;case w:_=9;break t;case U:_=11;break t;case B:_=14;break t;case T:_=16,o=null;break t}_=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=vi(_,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function Ls(e,n,a,o){return e=vi(7,e,o,n),e.lanes=a,e}function Qu(e,n,a){return e=vi(6,e,null,n),e.lanes=a,e}function xm(e){var n=vi(18,null,null,0);return n.stateNode=e,n}function Ju(e,n,a){return n=vi(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Sm=new WeakMap;function Ci(e,n){if(typeof e=="object"&&e!==null){var a=Sm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:We(n)},Sm.set(e,n),n)}return{value:e,source:n,stack:We(n)}}var dr=[],pr=0,Pl=null,Mo=0,wi=[],Di=0,Za=null,ea=1,na="";function Sa(e,n){dr[pr++]=Mo,dr[pr++]=Pl,Pl=e,Mo=n}function ym(e,n,a){wi[Di++]=ea,wi[Di++]=na,wi[Di++]=Za,Za=e;var o=ea;e=na;var u=32-Gt(o)-1;o&=~(1<<u),a+=1;var f=32-Gt(n)+u;if(30<f){var _=u-u%5;f=(o&(1<<_)-1).toString(32),o>>=_,u-=_,ea=1<<32-Gt(n)+u|a<<u|o,na=f+e}else ea=1<<f|a<<u|o,na=e}function $u(e){e.return!==null&&(Sa(e,1),ym(e,1,0))}function tf(e){for(;e===Pl;)Pl=dr[--pr],dr[pr]=null,Mo=dr[--pr],dr[pr]=null;for(;e===Za;)Za=wi[--Di],wi[Di]=null,na=wi[--Di],wi[Di]=null,ea=wi[--Di],wi[Di]=null}function Mm(e,n){wi[Di++]=ea,wi[Di++]=na,wi[Di++]=Za,ea=n.id,na=n.overflow,Za=e}var kn=null,hn=null,Ue=!1,Ka=null,Ni=!1,ef=Error(s(519));function Qa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Eo(Ci(n,e)),ef}function Em(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[pt]=e,n[It]=o,a){case"dialog":Re("cancel",n),Re("close",n);break;case"iframe":case"object":case"embed":Re("load",n);break;case"video":case"audio":for(a=0;a<Wo.length;a++)Re(Wo[a],n);break;case"source":Re("error",n);break;case"img":case"image":case"link":Re("error",n),Re("load",n);break;case"details":Re("toggle",n);break;case"input":Re("invalid",n),Qn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Re("invalid",n);break;case"textarea":Re("invalid",n),Hi(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Gg(n.textContent,a)?(o.popover!=null&&(Re("beforetoggle",n),Re("toggle",n)),o.onScroll!=null&&Re("scroll",n),o.onScrollEnd!=null&&Re("scrollend",n),o.onClick!=null&&(n.onclick=_a),n=!0):n=!1,n||Qa(e,!0)}function bm(e){for(kn=e.return;kn;)switch(kn.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:kn=kn.return}}function mr(e){if(e!==kn)return!1;if(!Ue)return bm(e),Ue=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Sh(e.type,e.memoizedProps)),a=!a),a&&hn&&Qa(e),bm(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));hn=Zg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));hn=Zg(e)}else n===27?(n=hn,fs(e.type)?(e=Th,Th=null,hn=e):hn=n):hn=kn?Li(e.stateNode.nextSibling):null;return!0}function Os(){hn=kn=null,Ue=!1}function nf(){var e=Ka;return e!==null&&(fi===null?fi=e:fi.push.apply(fi,e),Ka=null),e}function Eo(e){Ka===null?Ka=[e]:Ka.push(e)}var af=O(null),Ps=null,ya=null;function Ja(e,n,a){Mt(af,n._currentValue),n._currentValue=a}function Ma(e){e._currentValue=af.current,Q(af)}function sf(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function rf(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var C=f;f=u;for(var F=0;F<n.length;F++)if(C.context===n[F]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),sf(f.return,a,e),o||(_=null);break t}f=C.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),sf(_,a,e),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===e){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function gr(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var C=u.type;_i(u.pendingProps.value,_.value)||(e!==null?e.push(C):e=[C])}}else if(u===bt.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Ko):e=[Ko])}u=u.return}e!==null&&rf(n,e,a,o),n.flags|=262144}function Il(e){for(e=e.firstContext;e!==null;){if(!_i(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Is(e){Ps=e,ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Xn(e){return Tm(Ps,e)}function zl(e,n){return Ps===null&&Is(e),Tm(e,n)}function Tm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ya===null){if(e===null)throw Error(s(308));ya=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ya=ya.next=n;return a}var pS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},mS=r.unstable_scheduleCallback,gS=r.unstable_NormalPriority,Rn={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function of(){return{controller:new pS,data:new Map,refCount:0}}function bo(e){e.refCount--,e.refCount===0&&mS(gS,function(){e.controller.abort()})}var To=null,lf=0,_r=0,vr=null;function _S(e,n){if(To===null){var a=To=[];lf=0,_r=fh(),vr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return lf++,n.then(Am,Am),n}function Am(){if(--lf===0&&To!==null){vr!==null&&(vr.status="fulfilled");var e=To;To=null,_r=0,vr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function vS(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Rm=L.S;L.S=function(e,n){ug=Dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&_S(e,n),Rm!==null&&Rm(e,n)};var zs=O(null);function cf(){var e=zs.current;return e!==null?e:fn.pooledCache}function Bl(e,n){n===null?Mt(zs,zs.current):Mt(zs,n.pool)}function Cm(){var e=cf();return e===null?null:{parent:Rn._currentValue,pool:e}}var xr=Error(s(460)),uf=Error(s(474)),Fl=Error(s(542)),Gl={then:function(){}};function wm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Dm(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(_a,_a),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Um(e),e;default:if(typeof n.status=="string")n.then(_a,_a);else{if(e=fn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Um(e),e}throw Fs=n,xr}}function Bs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,xr):a}}var Fs=null;function Nm(){if(Fs===null)throw Error(s(459));var e=Fs;return Fs=null,e}function Um(e){if(e===xr||e===Fl)throw Error(s(483))}var Sr=null,Ao=0;function Hl(e){var n=Ao;return Ao+=1,Sr===null&&(Sr=[]),Dm(Sr,e,n)}function Ro(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Vl(e,n){throw n.$$typeof===g?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Lm(e){function n(j,k){if(e){var it=j.deletions;it===null?(j.deletions=[k],j.flags|=16):it.push(k)}}function a(j,k){if(!e)return null;for(;k!==null;)n(j,k),k=k.sibling;return null}function o(j){for(var k=new Map;j!==null;)j.key!==null?k.set(j.key,j):k.set(j.index,j),j=j.sibling;return k}function u(j,k){return j=xa(j,k),j.index=0,j.sibling=null,j}function f(j,k,it){return j.index=it,e?(it=j.alternate,it!==null?(it=it.index,it<k?(j.flags|=67108866,k):it):(j.flags|=67108866,k)):(j.flags|=1048576,k)}function _(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function C(j,k,it,xt){return k===null||k.tag!==6?(k=Qu(it,j.mode,xt),k.return=j,k):(k=u(k,it),k.return=j,k)}function F(j,k,it,xt){var se=it.type;return se===R?mt(j,k,it.props.children,xt,it.key):k!==null&&(k.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===T&&Bs(se)===k.type)?(k=u(k,it.props),Ro(k,it),k.return=j,k):(k=Ol(it.type,it.key,it.props,null,j.mode,xt),Ro(k,it),k.return=j,k)}function at(j,k,it,xt){return k===null||k.tag!==4||k.stateNode.containerInfo!==it.containerInfo||k.stateNode.implementation!==it.implementation?(k=Ju(it,j.mode,xt),k.return=j,k):(k=u(k,it.children||[]),k.return=j,k)}function mt(j,k,it,xt,se){return k===null||k.tag!==7?(k=Ls(it,j.mode,xt,se),k.return=j,k):(k=u(k,it),k.return=j,k)}function yt(j,k,it){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Qu(""+k,j.mode,it),k.return=j,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case M:return it=Ol(k.type,k.key,k.props,null,j.mode,it),Ro(it,k),it.return=j,it;case b:return k=Ju(k,j.mode,it),k.return=j,k;case T:return k=Bs(k),yt(j,k,it)}if(Y(k)||$(k))return k=Ls(k,j.mode,it,null),k.return=j,k;if(typeof k.then=="function")return yt(j,Hl(k),it);if(k.$$typeof===N)return yt(j,zl(j,k),it);Vl(j,k)}return null}function lt(j,k,it,xt){var se=k!==null?k.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return se!==null?null:C(j,k,""+it,xt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case M:return it.key===se?F(j,k,it,xt):null;case b:return it.key===se?at(j,k,it,xt):null;case T:return it=Bs(it),lt(j,k,it,xt)}if(Y(it)||$(it))return se!==null?null:mt(j,k,it,xt,null);if(typeof it.then=="function")return lt(j,k,Hl(it),xt);if(it.$$typeof===N)return lt(j,k,zl(j,it),xt);Vl(j,it)}return null}function ct(j,k,it,xt,se){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return j=j.get(it)||null,C(k,j,""+xt,se);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case M:return j=j.get(xt.key===null?it:xt.key)||null,F(k,j,xt,se);case b:return j=j.get(xt.key===null?it:xt.key)||null,at(k,j,xt,se);case T:return xt=Bs(xt),ct(j,k,it,xt,se)}if(Y(xt)||$(xt))return j=j.get(it)||null,mt(k,j,xt,se,null);if(typeof xt.then=="function")return ct(j,k,it,Hl(xt),se);if(xt.$$typeof===N)return ct(j,k,it,zl(k,xt),se);Vl(k,xt)}return null}function te(j,k,it,xt){for(var se=null,Be=null,ee=k,ve=k=0,Ne=null;ee!==null&&ve<it.length;ve++){ee.index>ve?(Ne=ee,ee=null):Ne=ee.sibling;var Fe=lt(j,ee,it[ve],xt);if(Fe===null){ee===null&&(ee=Ne);break}e&&ee&&Fe.alternate===null&&n(j,ee),k=f(Fe,k,ve),Be===null?se=Fe:Be.sibling=Fe,Be=Fe,ee=Ne}if(ve===it.length)return a(j,ee),Ue&&Sa(j,ve),se;if(ee===null){for(;ve<it.length;ve++)ee=yt(j,it[ve],xt),ee!==null&&(k=f(ee,k,ve),Be===null?se=ee:Be.sibling=ee,Be=ee);return Ue&&Sa(j,ve),se}for(ee=o(ee);ve<it.length;ve++)Ne=ct(ee,j,ve,it[ve],xt),Ne!==null&&(e&&Ne.alternate!==null&&ee.delete(Ne.key===null?ve:Ne.key),k=f(Ne,k,ve),Be===null?se=Ne:Be.sibling=Ne,Be=Ne);return e&&ee.forEach(function(gs){return n(j,gs)}),Ue&&Sa(j,ve),se}function ue(j,k,it,xt){if(it==null)throw Error(s(151));for(var se=null,Be=null,ee=k,ve=k=0,Ne=null,Fe=it.next();ee!==null&&!Fe.done;ve++,Fe=it.next()){ee.index>ve?(Ne=ee,ee=null):Ne=ee.sibling;var gs=lt(j,ee,Fe.value,xt);if(gs===null){ee===null&&(ee=Ne);break}e&&ee&&gs.alternate===null&&n(j,ee),k=f(gs,k,ve),Be===null?se=gs:Be.sibling=gs,Be=gs,ee=Ne}if(Fe.done)return a(j,ee),Ue&&Sa(j,ve),se;if(ee===null){for(;!Fe.done;ve++,Fe=it.next())Fe=yt(j,Fe.value,xt),Fe!==null&&(k=f(Fe,k,ve),Be===null?se=Fe:Be.sibling=Fe,Be=Fe);return Ue&&Sa(j,ve),se}for(ee=o(ee);!Fe.done;ve++,Fe=it.next())Fe=ct(ee,j,ve,Fe.value,xt),Fe!==null&&(e&&Fe.alternate!==null&&ee.delete(Fe.key===null?ve:Fe.key),k=f(Fe,k,ve),Be===null?se=Fe:Be.sibling=Fe,Be=Fe);return e&&ee.forEach(function(wy){return n(j,wy)}),Ue&&Sa(j,ve),se}function rn(j,k,it,xt){if(typeof it=="object"&&it!==null&&it.type===R&&it.key===null&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case M:t:{for(var se=it.key;k!==null;){if(k.key===se){if(se=it.type,se===R){if(k.tag===7){a(j,k.sibling),xt=u(k,it.props.children),xt.return=j,j=xt;break t}}else if(k.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===T&&Bs(se)===k.type){a(j,k.sibling),xt=u(k,it.props),Ro(xt,it),xt.return=j,j=xt;break t}a(j,k);break}else n(j,k);k=k.sibling}it.type===R?(xt=Ls(it.props.children,j.mode,xt,it.key),xt.return=j,j=xt):(xt=Ol(it.type,it.key,it.props,null,j.mode,xt),Ro(xt,it),xt.return=j,j=xt)}return _(j);case b:t:{for(se=it.key;k!==null;){if(k.key===se)if(k.tag===4&&k.stateNode.containerInfo===it.containerInfo&&k.stateNode.implementation===it.implementation){a(j,k.sibling),xt=u(k,it.children||[]),xt.return=j,j=xt;break t}else{a(j,k);break}else n(j,k);k=k.sibling}xt=Ju(it,j.mode,xt),xt.return=j,j=xt}return _(j);case T:return it=Bs(it),rn(j,k,it,xt)}if(Y(it))return te(j,k,it,xt);if($(it)){if(se=$(it),typeof se!="function")throw Error(s(150));return it=se.call(it),ue(j,k,it,xt)}if(typeof it.then=="function")return rn(j,k,Hl(it),xt);if(it.$$typeof===N)return rn(j,k,zl(j,it),xt);Vl(j,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,k!==null&&k.tag===6?(a(j,k.sibling),xt=u(k,it),xt.return=j,j=xt):(a(j,k),xt=Qu(it,j.mode,xt),xt.return=j,j=xt),_(j)):a(j,k)}return function(j,k,it,xt){try{Ao=0;var se=rn(j,k,it,xt);return Sr=null,se}catch(ee){if(ee===xr||ee===Fl)throw ee;var Be=vi(29,ee,null,j.mode);return Be.lanes=xt,Be.return=j,Be}finally{}}}var Gs=Lm(!0),Om=Lm(!1),$a=!1;function ff(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ts(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function es(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ke&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Ll(e),_m(e,null,a),n}return Ul(e,o,n,a),Ll(e)}function Co(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Vt(e,a)}}function df(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var pf=!1;function wo(){if(pf){var e=vr;if(e!==null)throw e}}function Do(e,n,a,o){pf=!1;var u=e.updateQueue;$a=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var F=C,at=F.next;F.next=null,_===null?f=at:_.next=at,_=F;var mt=e.alternate;mt!==null&&(mt=mt.updateQueue,C=mt.lastBaseUpdate,C!==_&&(C===null?mt.firstBaseUpdate=at:C.next=at,mt.lastBaseUpdate=F))}if(f!==null){var yt=u.baseState;_=0,mt=at=F=null,C=f;do{var lt=C.lane&-536870913,ct=lt!==C.lane;if(ct?(De&lt)===lt:(o&lt)===lt){lt!==0&&lt===_r&&(pf=!0),mt!==null&&(mt=mt.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var te=e,ue=C;lt=n;var rn=a;switch(ue.tag){case 1:if(te=ue.payload,typeof te=="function"){yt=te.call(rn,yt,lt);break t}yt=te;break t;case 3:te.flags=te.flags&-65537|128;case 0:if(te=ue.payload,lt=typeof te=="function"?te.call(rn,yt,lt):te,lt==null)break t;yt=S({},yt,lt);break t;case 2:$a=!0}}lt=C.callback,lt!==null&&(e.flags|=64,ct&&(e.flags|=8192),ct=u.callbacks,ct===null?u.callbacks=[lt]:ct.push(lt))}else ct={lane:lt,tag:C.tag,payload:C.payload,callback:C.callback,next:null},mt===null?(at=mt=ct,F=yt):mt=mt.next=ct,_|=lt;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;ct=C,C=ct.next,ct.next=null,u.lastBaseUpdate=ct,u.shared.pending=null}}while(!0);mt===null&&(F=yt),u.baseState=F,u.firstBaseUpdate=at,u.lastBaseUpdate=mt,f===null&&(u.shared.lanes=0),rs|=_,e.lanes=_,e.memoizedState=yt}}function Pm(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Im(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Pm(a[e],n)}var yr=O(null),kl=O(0);function zm(e,n){e=Na,Mt(kl,e),Mt(yr,n),Na=e|n.baseLanes}function mf(){Mt(kl,Na),Mt(yr,yr.current)}function gf(){Na=kl.current,Q(yr),Q(kl)}var xi=O(null),Ui=null;function ns(e){var n=e.alternate;Mt(Tn,Tn.current&1),Mt(xi,e),Ui===null&&(n===null||yr.current!==null||n.memoizedState!==null)&&(Ui=e)}function _f(e){Mt(Tn,Tn.current),Mt(xi,e),Ui===null&&(Ui=e)}function Bm(e){e.tag===22?(Mt(Tn,Tn.current),Mt(xi,e),Ui===null&&(Ui=e)):is()}function is(){Mt(Tn,Tn.current),Mt(xi,xi.current)}function Si(e){Q(xi),Ui===e&&(Ui=null),Q(Tn)}var Tn=O(0);function Xl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Eh(a)||bh(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ea=0,_e=null,an=null,Cn=null,Wl=!1,Mr=!1,Hs=!1,ql=0,No=0,Er=null,xS=0;function yn(){throw Error(s(321))}function vf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!_i(e[a],n[a]))return!1;return!0}function xf(e,n,a,o,u,f){return Ea=f,_e=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,L.H=e===null||e.memoizedState===null?y0:Of,Hs=!1,f=a(o,u),Hs=!1,Mr&&(f=Gm(n,a,o,u)),Fm(e),f}function Fm(e){L.H=Oo;var n=an!==null&&an.next!==null;if(Ea=0,Cn=an=_e=null,Wl=!1,No=0,Er=null,n)throw Error(s(300));e===null||wn||(e=e.dependencies,e!==null&&Il(e)&&(wn=!0))}function Gm(e,n,a,o){_e=e;var u=0;do{if(Mr&&(Er=null),No=0,Mr=!1,25<=u)throw Error(s(301));if(u+=1,Cn=an=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}L.H=M0,f=n(a,o)}while(Mr);return f}function SS(){var e=L.H,n=e.useState()[0];return n=typeof n.then=="function"?Uo(n):n,e=e.useState()[0],(an!==null?an.memoizedState:null)!==e&&(_e.flags|=1024),n}function Sf(){var e=ql!==0;return ql=0,e}function yf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Mf(e){if(Wl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Wl=!1}Ea=0,Cn=an=_e=null,Mr=!1,No=ql=0,Er=null}function ii(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?_e.memoizedState=Cn=e:Cn=Cn.next=e,Cn}function An(){if(an===null){var e=_e.alternate;e=e!==null?e.memoizedState:null}else e=an.next;var n=Cn===null?_e.memoizedState:Cn.next;if(n!==null)Cn=n,an=e;else{if(e===null)throw _e.alternate===null?Error(s(467)):Error(s(310));an=e,e={memoizedState:an.memoizedState,baseState:an.baseState,baseQueue:an.baseQueue,queue:an.queue,next:null},Cn===null?_e.memoizedState=Cn=e:Cn=Cn.next=e}return Cn}function Yl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Uo(e){var n=No;return No+=1,Er===null&&(Er=[]),e=Dm(Er,e,n),n=_e,(Cn===null?n.memoizedState:Cn.next)===null&&(n=n.alternate,L.H=n===null||n.memoizedState===null?y0:Of),e}function jl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Uo(e);if(e.$$typeof===N)return Xn(e)}throw Error(s(438,String(e)))}function Ef(e){var n=null,a=_e.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=_e.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Yl(),_e.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=K;return n.index++,a}function ba(e,n){return typeof n=="function"?n(e):n}function Zl(e){var n=An();return bf(n,an,e)}function bf(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var C=_=null,F=null,at=n,mt=!1;do{var yt=at.lane&-536870913;if(yt!==at.lane?(De&yt)===yt:(Ea&yt)===yt){var lt=at.revertLane;if(lt===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null}),yt===_r&&(mt=!0);else if((Ea&lt)===lt){at=at.next,lt===_r&&(mt=!0);continue}else yt={lane:0,revertLane:at.revertLane,gesture:null,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null},F===null?(C=F=yt,_=f):F=F.next=yt,_e.lanes|=lt,rs|=lt;yt=at.action,Hs&&a(f,yt),f=at.hasEagerState?at.eagerState:a(f,yt)}else lt={lane:yt,revertLane:at.revertLane,gesture:at.gesture,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null},F===null?(C=F=lt,_=f):F=F.next=lt,_e.lanes|=yt,rs|=yt;at=at.next}while(at!==null&&at!==n);if(F===null?_=f:F.next=C,!_i(f,e.memoizedState)&&(wn=!0,mt&&(a=vr,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=F,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Tf(e){var n=An(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=e(f,_.action),_=_.next;while(_!==u);_i(f,n.memoizedState)||(wn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Hm(e,n,a){var o=_e,u=An(),f=Ue;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!_i((an||u).memoizedState,a);if(_&&(u.memoizedState=a,wn=!0),u=u.queue,Cf(Xm.bind(null,o,u,e),[e]),u.getSnapshot!==n||_||Cn!==null&&Cn.memoizedState.tag&1){if(o.flags|=2048,br(9,{destroy:void 0},km.bind(null,o,u,a,n),null),fn===null)throw Error(s(349));f||(Ea&127)!==0||Vm(o,n,a)}return a}function Vm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=_e.updateQueue,n===null?(n=Yl(),_e.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function km(e,n,a,o){n.value=a,n.getSnapshot=o,Wm(n)&&qm(e)}function Xm(e,n,a){return a(function(){Wm(n)&&qm(e)})}function Wm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!_i(e,a)}catch{return!0}}function qm(e){var n=Us(e,2);n!==null&&hi(n,e,2)}function Af(e){var n=ii();if(typeof e=="function"){var a=e;if(e=a(),Hs){Ft(!0);try{a()}finally{Ft(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:e},n}function Ym(e,n,a,o){return e.baseState=a,bf(e,an,typeof o=="function"?o:ba)}function yS(e,n,a,o,u){if(Jl(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};L.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,jm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function jm(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=L.T,_={};L.T=_;try{var C=a(u,o),F=L.S;F!==null&&F(_,C),Zm(e,n,C)}catch(at){Rf(e,n,at)}finally{f!==null&&_.types!==null&&(f.types=_.types),L.T=f}}else try{f=a(u,o),Zm(e,n,f)}catch(at){Rf(e,n,at)}}function Zm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Km(e,n,o)},function(o){return Rf(e,n,o)}):Km(e,n,a)}function Km(e,n,a){n.status="fulfilled",n.value=a,Qm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,jm(e,a)))}function Rf(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Qm(n),n=n.next;while(n!==o)}e.action=null}function Qm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Jm(e,n){return n}function $m(e,n){if(Ue){var a=fn.formState;if(a!==null){t:{var o=_e;if(Ue){if(hn){e:{for(var u=hn,f=Ni;u.nodeType!==8;){if(!f){u=null;break e}if(u=Li(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){hn=Li(u.nextSibling),o=u.data==="F!";break t}}Qa(o)}o=!1}o&&(n=a[0])}}return a=ii(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jm,lastRenderedState:n},a.queue=o,a=v0.bind(null,_e,o),o.dispatch=a,o=Af(!1),f=Lf.bind(null,_e,!1,o.queue),o=ii(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=yS.bind(null,_e,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function t0(e){var n=An();return e0(n,an,e)}function e0(e,n,a){if(n=bf(e,n,Jm)[0],e=Zl(ba)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Uo(n)}catch(_){throw _===xr?Fl:_}else o=n;n=An();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(_e.flags|=2048,br(9,{destroy:void 0},MS.bind(null,u,a),null)),[o,f,e]}function MS(e,n){e.action=n}function n0(e){var n=An(),a=an;if(a!==null)return e0(n,a,e);An(),n=n.memoizedState,a=An();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function br(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=_e.updateQueue,n===null&&(n=Yl(),_e.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function i0(){return An().memoizedState}function Kl(e,n,a,o){var u=ii();_e.flags|=e,u.memoizedState=br(1|n,{destroy:void 0},a,o===void 0?null:o)}function Ql(e,n,a,o){var u=An();o=o===void 0?null:o;var f=u.memoizedState.inst;an!==null&&o!==null&&vf(o,an.memoizedState.deps)?u.memoizedState=br(n,f,a,o):(_e.flags|=e,u.memoizedState=br(1|n,f,a,o))}function a0(e,n){Kl(8390656,8,e,n)}function Cf(e,n){Ql(2048,8,e,n)}function ES(e){_e.flags|=4;var n=_e.updateQueue;if(n===null)n=Yl(),_e.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function s0(e){var n=An().memoizedState;return ES({ref:n,nextImpl:e}),function(){if((ke&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function r0(e,n){return Ql(4,2,e,n)}function o0(e,n){return Ql(4,4,e,n)}function l0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function c0(e,n,a){a=a!=null?a.concat([e]):null,Ql(4,4,l0.bind(null,n,e),a)}function wf(){}function u0(e,n){var a=An();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&vf(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function f0(e,n){var a=An();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&vf(n,o[1]))return o[0];if(o=e(),Hs){Ft(!0);try{e()}finally{Ft(!1)}}return a.memoizedState=[o,n],o}function Df(e,n,a){return a===void 0||(Ea&1073741824)!==0&&(De&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=hg(),_e.lanes|=e,rs|=e,a)}function h0(e,n,a,o){return _i(a,n)?a:yr.current!==null?(e=Df(e,a,o),_i(e,n)||(wn=!0),e):(Ea&42)===0||(Ea&1073741824)!==0&&(De&261930)===0?(wn=!0,e.memoizedState=a):(e=hg(),_e.lanes|=e,rs|=e,n)}function d0(e,n,a,o,u){var f=z.p;z.p=f!==0&&8>f?f:8;var _=L.T,C={};L.T=C,Lf(e,!1,n,a);try{var F=u(),at=L.S;if(at!==null&&at(C,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var mt=vS(F,o);Lo(e,n,mt,Ei(e))}else Lo(e,n,o,Ei(e))}catch(yt){Lo(e,n,{then:function(){},status:"rejected",reason:yt},Ei())}finally{z.p=f,_!==null&&C.types!==null&&(_.types=C.types),L.T=_}}function bS(){}function Nf(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=p0(e).queue;d0(e,u,n,nt,a===null?bS:function(){return m0(e),a(o)})}function p0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:nt,baseState:nt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:nt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function m0(e){var n=p0(e);n.next===null&&(n=e.alternate.memoizedState),Lo(e,n.next.queue,{},Ei())}function Uf(){return Xn(Ko)}function g0(){return An().memoizedState}function _0(){return An().memoizedState}function TS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Ei();e=ts(a);var o=es(n,e,a);o!==null&&(hi(o,n,a),Co(o,n,a)),n={cache:of()},e.payload=n;return}n=n.return}}function AS(e,n,a){var o=Ei();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Jl(e)?x0(n,a):(a=Zu(e,n,a,o),a!==null&&(hi(a,e,o),S0(a,n,o)))}function v0(e,n,a){var o=Ei();Lo(e,n,a,o)}function Lo(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Jl(e))x0(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,C=f(_,a);if(u.hasEagerState=!0,u.eagerState=C,_i(C,_))return Ul(e,n,u,0),fn===null&&Nl(),!1}catch{}finally{}if(a=Zu(e,n,u,o),a!==null)return hi(a,e,o),S0(a,n,o),!0}return!1}function Lf(e,n,a,o){if(o={lane:2,revertLane:fh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Jl(e)){if(n)throw Error(s(479))}else n=Zu(e,a,o,2),n!==null&&hi(n,e,2)}function Jl(e){var n=e.alternate;return e===_e||n!==null&&n===_e}function x0(e,n){Mr=Wl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function S0(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Vt(e,a)}}var Oo={readContext:Xn,use:jl,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useLayoutEffect:yn,useInsertionEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useSyncExternalStore:yn,useId:yn,useHostTransitionStatus:yn,useFormState:yn,useActionState:yn,useOptimistic:yn,useMemoCache:yn,useCacheRefresh:yn};Oo.useEffectEvent=yn;var y0={readContext:Xn,use:jl,useCallback:function(e,n){return ii().memoizedState=[e,n===void 0?null:n],e},useContext:Xn,useEffect:a0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Kl(4194308,4,l0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Kl(4194308,4,e,n)},useInsertionEffect:function(e,n){Kl(4,2,e,n)},useMemo:function(e,n){var a=ii();n=n===void 0?null:n;var o=e();if(Hs){Ft(!0);try{e()}finally{Ft(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=ii();if(a!==void 0){var u=a(n);if(Hs){Ft(!0);try{a(n)}finally{Ft(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=AS.bind(null,_e,e),[o.memoizedState,e]},useRef:function(e){var n=ii();return e={current:e},n.memoizedState=e},useState:function(e){e=Af(e);var n=e.queue,a=v0.bind(null,_e,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:wf,useDeferredValue:function(e,n){var a=ii();return Df(a,e,n)},useTransition:function(){var e=Af(!1);return e=d0.bind(null,_e,e.queue,!0,!1),ii().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=_e,u=ii();if(Ue){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),fn===null)throw Error(s(349));(De&127)!==0||Vm(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,a0(Xm.bind(null,o,f,e),[e]),o.flags|=2048,br(9,{destroy:void 0},km.bind(null,o,f,a,n),null),a},useId:function(){var e=ii(),n=fn.identifierPrefix;if(Ue){var a=na,o=ea;a=(o&~(1<<32-Gt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ql++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=xS++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Uf,useFormState:$m,useActionState:$m,useOptimistic:function(e){var n=ii();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Lf.bind(null,_e,!0,a),a.dispatch=n,[e,n]},useMemoCache:Ef,useCacheRefresh:function(){return ii().memoizedState=TS.bind(null,_e)},useEffectEvent:function(e){var n=ii(),a={impl:e};return n.memoizedState=a,function(){if((ke&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Of={readContext:Xn,use:jl,useCallback:u0,useContext:Xn,useEffect:Cf,useImperativeHandle:c0,useInsertionEffect:r0,useLayoutEffect:o0,useMemo:f0,useReducer:Zl,useRef:i0,useState:function(){return Zl(ba)},useDebugValue:wf,useDeferredValue:function(e,n){var a=An();return h0(a,an.memoizedState,e,n)},useTransition:function(){var e=Zl(ba)[0],n=An().memoizedState;return[typeof e=="boolean"?e:Uo(e),n]},useSyncExternalStore:Hm,useId:g0,useHostTransitionStatus:Uf,useFormState:t0,useActionState:t0,useOptimistic:function(e,n){var a=An();return Ym(a,an,e,n)},useMemoCache:Ef,useCacheRefresh:_0};Of.useEffectEvent=s0;var M0={readContext:Xn,use:jl,useCallback:u0,useContext:Xn,useEffect:Cf,useImperativeHandle:c0,useInsertionEffect:r0,useLayoutEffect:o0,useMemo:f0,useReducer:Tf,useRef:i0,useState:function(){return Tf(ba)},useDebugValue:wf,useDeferredValue:function(e,n){var a=An();return an===null?Df(a,e,n):h0(a,an.memoizedState,e,n)},useTransition:function(){var e=Tf(ba)[0],n=An().memoizedState;return[typeof e=="boolean"?e:Uo(e),n]},useSyncExternalStore:Hm,useId:g0,useHostTransitionStatus:Uf,useFormState:n0,useActionState:n0,useOptimistic:function(e,n){var a=An();return an!==null?Ym(a,an,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ef,useCacheRefresh:_0};M0.useEffectEvent=s0;function Pf(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:S({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var If={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=Ei(),u=ts(o);u.payload=n,a!=null&&(u.callback=a),n=es(e,u,o),n!==null&&(hi(n,e,o),Co(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=Ei(),u=ts(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=es(e,u,o),n!==null&&(hi(n,e,o),Co(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Ei(),o=ts(a);o.tag=2,n!=null&&(o.callback=n),n=es(e,o,a),n!==null&&(hi(n,e,a),Co(n,e,a))}};function E0(e,n,a,o,u,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,_):n.prototype&&n.prototype.isPureReactComponent?!So(a,o)||!So(u,f):!0}function b0(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&If.enqueueReplaceState(n,n.state,null)}function Vs(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=S({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function T0(e){Dl(e)}function A0(e){console.error(e)}function R0(e){Dl(e)}function $l(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function C0(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function zf(e,n,a){return a=ts(a),a.tag=3,a.payload={element:null},a.callback=function(){$l(e,n)},a}function w0(e){return e=ts(e),e.tag=3,e}function D0(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){C0(n,a,o)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){C0(n,a,o),typeof u!="function"&&(os===null?os=new Set([this]):os.add(this));var C=o.stack;this.componentDidCatch(o.value,{componentStack:C!==null?C:""})})}function RS(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&gr(n,a,u,!0),a=xi.current,a!==null){switch(a.tag){case 31:case 13:return Ui===null?fc():a.alternate===null&&Mn===0&&(Mn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Gl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),lh(e,o,u)),!1;case 22:return a.flags|=65536,o===Gl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),lh(e,o,u)),!1}throw Error(s(435,a.tag))}return lh(e,o,u),fc(),!1}if(Ue)return n=xi.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==ef&&(e=Error(s(422),{cause:o}),Eo(Ci(e,a)))):(o!==ef&&(n=Error(s(423),{cause:o}),Eo(Ci(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=Ci(o,a),u=zf(e.stateNode,o,u),df(e,u),Mn!==4&&(Mn=2)),!1;var f=Error(s(520),{cause:o});if(f=Ci(f,a),Vo===null?Vo=[f]:Vo.push(f),Mn!==4&&(Mn=2),n===null)return!0;o=Ci(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=zf(a.stateNode,o,e),df(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(os===null||!os.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=w0(u),D0(u,e,a,o),df(a,u),!1}a=a.return}while(a!==null);return!1}var Bf=Error(s(461)),wn=!1;function Wn(e,n,a,o){n.child=e===null?Om(n,null,a,o):Gs(n,e.child,a,o)}function N0(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var _={};for(var C in o)C!=="ref"&&(_[C]=o[C])}else _=o;return Is(n),o=xf(e,n,a,_,f,u),C=Sf(),e!==null&&!wn?(yf(e,n,u),Ta(e,n,u)):(Ue&&C&&$u(n),n.flags|=1,Wn(e,n,o,u),n.child)}function U0(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!Ku(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,L0(e,n,f,o,u)):(e=Ol(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!qf(e,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:So,a(_,o)&&e.ref===n.ref)return Ta(e,n,u)}return n.flags|=1,e=xa(f,o),e.ref=n.ref,e.return=n,n.child=e}function L0(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(So(f,o)&&e.ref===n.ref)if(wn=!1,n.pendingProps=o=f,qf(e,u))(e.flags&131072)!==0&&(wn=!0);else return n.lanes=e.lanes,Ta(e,n,u)}return Ff(e,n,a,o,u)}function O0(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return P0(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Bl(n,f!==null?f.cachePool:null),f!==null?zm(n,f):mf(),Bm(n);else return o=n.lanes=536870912,P0(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Bl(n,f.cachePool),zm(n,f),is(),n.memoizedState=null):(e!==null&&Bl(n,null),mf(),is());return Wn(e,n,u,a),n.child}function Po(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function P0(e,n,a,o,u){var f=cf();return f=f===null?null:{parent:Rn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Bl(n,null),mf(),Bm(n),e!==null&&gr(e,n,o,!0),n.childLanes=u,null}function tc(e,n){return n=nc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function I0(e,n,a){return Gs(n,e.child,null,a),e=tc(n,n.pendingProps),e.flags|=2,Si(n),n.memoizedState=null,e}function CS(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Ue){if(o.mode==="hidden")return e=tc(n,o),n.lanes=536870912,Po(null,e);if(_f(n),(e=hn)?(e=jg(e,Ni),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Za!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=xm(e),a.return=n,n.child=a,kn=n,hn=null)):e=null,e===null)throw Qa(n);return n.lanes=536870912,null}return tc(n,o)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(_f(n),u)if(n.flags&256)n.flags&=-257,n=I0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(wn||gr(e,n,a,!1),u=(a&e.childLanes)!==0,wn||u){if(o=fn,o!==null&&(_=Zn(o,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Us(e,_),hi(o,e,_),Bf;fc(),n=I0(e,n,a)}else e=f.treeContext,hn=Li(_.nextSibling),kn=n,Ue=!0,Ka=null,Ni=!1,e!==null&&Mm(n,e),n=tc(n,o),n.flags|=4096;return n}return e=xa(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function ec(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Ff(e,n,a,o,u){return Is(n),a=xf(e,n,a,o,void 0,u),o=Sf(),e!==null&&!wn?(yf(e,n,u),Ta(e,n,u)):(Ue&&o&&$u(n),n.flags|=1,Wn(e,n,a,u),n.child)}function z0(e,n,a,o,u,f){return Is(n),n.updateQueue=null,a=Gm(n,o,a,u),Fm(e),o=Sf(),e!==null&&!wn?(yf(e,n,f),Ta(e,n,f)):(Ue&&o&&$u(n),n.flags|=1,Wn(e,n,a,f),n.child)}function B0(e,n,a,o,u){if(Is(n),n.stateNode===null){var f=hr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Xn(_)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=If,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},ff(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Xn(_):hr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Pf(n,a,_,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&If.enqueueReplaceState(f,f.state,null),Do(n,o,f,u),wo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var C=n.memoizedProps,F=Vs(a,C);f.props=F;var at=f.context,mt=a.contextType;_=hr,typeof mt=="object"&&mt!==null&&(_=Xn(mt));var yt=a.getDerivedStateFromProps;mt=typeof yt=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,mt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||at!==_)&&b0(n,f,o,_),$a=!1;var lt=n.memoizedState;f.state=lt,Do(n,o,f,u),wo(),at=n.memoizedState,C||lt!==at||$a?(typeof yt=="function"&&(Pf(n,a,yt,o),at=n.memoizedState),(F=$a||E0(n,a,F,o,lt,at,_))?(mt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=at),f.props=o,f.state=at,f.context=_,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,hf(e,n),_=n.memoizedProps,mt=Vs(a,_),f.props=mt,yt=n.pendingProps,lt=f.context,at=a.contextType,F=hr,typeof at=="object"&&at!==null&&(F=Xn(at)),C=a.getDerivedStateFromProps,(at=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==yt||lt!==F)&&b0(n,f,o,F),$a=!1,lt=n.memoizedState,f.state=lt,Do(n,o,f,u),wo();var ct=n.memoizedState;_!==yt||lt!==ct||$a||e!==null&&e.dependencies!==null&&Il(e.dependencies)?(typeof C=="function"&&(Pf(n,a,C,o),ct=n.memoizedState),(mt=$a||E0(n,a,mt,o,lt,ct,F)||e!==null&&e.dependencies!==null&&Il(e.dependencies))?(at||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ct,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ct,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&lt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&lt===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ct),f.props=o,f.state=ct,f.context=F,o=mt):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&lt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&lt===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,ec(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=Gs(n,e.child,null,u),n.child=Gs(n,null,a,u)):Wn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Ta(e,n,u),e}function F0(e,n,a,o){return Os(),n.flags|=256,Wn(e,n,a,o),n.child}var Gf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hf(e){return{baseLanes:e,cachePool:Cm()}}function Vf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Mi),e}function G0(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(Tn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(Ue){if(u?ns(n):is(),(e=hn)?(e=jg(e,Ni),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Za!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=xm(e),a.return=n,n.child=a,kn=n,hn=null)):e=null,e===null)throw Qa(n);return bh(e)?n.lanes=32:n.lanes=536870912,null}var C=o.children;return o=o.fallback,u?(is(),u=n.mode,C=nc({mode:"hidden",children:C},u),o=Ls(o,u,a,null),C.return=n,o.return=n,C.sibling=o,n.child=C,o=n.child,o.memoizedState=Hf(a),o.childLanes=Vf(e,_,a),n.memoizedState=Gf,Po(null,o)):(ns(n),kf(n,C))}var F=e.memoizedState;if(F!==null&&(C=F.dehydrated,C!==null)){if(f)n.flags&256?(ns(n),n.flags&=-257,n=Xf(e,n,a)):n.memoizedState!==null?(is(),n.child=e.child,n.flags|=128,n=null):(is(),C=o.fallback,u=n.mode,o=nc({mode:"visible",children:o.children},u),C=Ls(C,u,a,null),C.flags|=2,o.return=n,C.return=n,o.sibling=C,n.child=o,Gs(n,e.child,null,a),o=n.child,o.memoizedState=Hf(a),o.childLanes=Vf(e,_,a),n.memoizedState=Gf,n=Po(null,o));else if(ns(n),bh(C)){if(_=C.nextSibling&&C.nextSibling.dataset,_)var at=_.dgst;_=at,o=Error(s(419)),o.stack="",o.digest=_,Eo({value:o,source:null,stack:null}),n=Xf(e,n,a)}else if(wn||gr(e,n,a,!1),_=(a&e.childLanes)!==0,wn||_){if(_=fn,_!==null&&(o=Zn(_,a),o!==0&&o!==F.retryLane))throw F.retryLane=o,Us(e,o),hi(_,e,o),Bf;Eh(C)||fc(),n=Xf(e,n,a)}else Eh(C)?(n.flags|=192,n.child=e.child,n=null):(e=F.treeContext,hn=Li(C.nextSibling),kn=n,Ue=!0,Ka=null,Ni=!1,e!==null&&Mm(n,e),n=kf(n,o.children),n.flags|=4096);return n}return u?(is(),C=o.fallback,u=n.mode,F=e.child,at=F.sibling,o=xa(F,{mode:"hidden",children:o.children}),o.subtreeFlags=F.subtreeFlags&65011712,at!==null?C=xa(at,C):(C=Ls(C,u,a,null),C.flags|=2),C.return=n,o.return=n,o.sibling=C,n.child=o,Po(null,o),o=n.child,C=e.child.memoizedState,C===null?C=Hf(a):(u=C.cachePool,u!==null?(F=Rn._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=Cm(),C={baseLanes:C.baseLanes|a,cachePool:u}),o.memoizedState=C,o.childLanes=Vf(e,_,a),n.memoizedState=Gf,Po(e.child,o)):(ns(n),a=e.child,e=a.sibling,a=xa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function kf(e,n){return n=nc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function nc(e,n){return e=vi(22,e,null,n),e.lanes=0,e}function Xf(e,n,a){return Gs(n,e.child,null,a),e=kf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function H0(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),sf(e.return,n,a)}function Wf(e,n,a,o,u,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=o,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function V0(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var _=Tn.current,C=(_&2)!==0;if(C?(_=_&1|2,n.flags|=128):_&=1,Mt(Tn,_),Wn(e,n,o,a),o=Ue?Mo:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&H0(e,a,n);else if(e.tag===19)H0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&Xl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Wf(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Xl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Wf(n,!0,a,null,f,o);break;case"together":Wf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function Ta(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),rs|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(gr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=xa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=xa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function qf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Il(e)))}function wS(e,n,a){switch(n.tag){case 3:Rt(n,n.stateNode.containerInfo),Ja(n,Rn,e.memoizedState.cache),Os();break;case 27:case 5:re(n);break;case 4:Rt(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,_f(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(ns(n),n.flags|=128,null):(a&n.child.childLanes)!==0?G0(e,n,a):(ns(n),e=Ta(e,n,a),e!==null?e.sibling:null);ns(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(gr(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return V0(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Mt(Tn,Tn.current),o)break;return null;case 22:return n.lanes=0,O0(e,n,a,n.pendingProps);case 24:Ja(n,Rn,e.memoizedState.cache)}return Ta(e,n,a)}function k0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)wn=!0;else{if(!qf(e,a)&&(n.flags&128)===0)return wn=!1,wS(e,n,a);wn=(e.flags&131072)!==0}else wn=!1,Ue&&(n.flags&1048576)!==0&&ym(n,Mo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=Bs(n.elementType),n.type=e,typeof e=="function")Ku(e)?(o=Vs(e,o),n.tag=1,n=B0(null,n,e,o,a)):(n.tag=0,n=Ff(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===U){n.tag=11,n=N0(null,n,e,o,a);break t}else if(u===B){n.tag=14,n=U0(null,n,e,o,a);break t}}throw n=gt(e)||e,Error(s(306,n,""))}}return n;case 0:return Ff(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Vs(o,n.pendingProps),B0(e,n,o,u,a);case 3:t:{if(Rt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,hf(e,n),Do(n,o,null,a);var _=n.memoizedState;if(o=_.cache,Ja(n,Rn,o),o!==f.cache&&rf(n,[Rn],a,!0),wo(),o=_.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=F0(e,n,o,a);break t}else if(o!==u){u=Ci(Error(s(424)),n),Eo(u),n=F0(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(hn=Li(e.firstChild),kn=n,Ue=!0,Ka=null,Ni=!0,a=Om(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Os(),o===u){n=Ta(e,n,a);break t}Wn(e,n,o,a)}n=n.child}return n;case 26:return ec(e,n),e===null?(a=t_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ue||(a=n.type,e=n.pendingProps,o=vc(ot.current).createElement(a),o[pt]=n,o[It]=e,qn(o,a,e),je(o),n.stateNode=o):n.memoizedState=t_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return re(n),e===null&&Ue&&(o=n.stateNode=Qg(n.type,n.pendingProps,ot.current),kn=n,Ni=!0,u=hn,fs(n.type)?(Th=u,hn=Li(o.firstChild)):hn=u),Wn(e,n,n.pendingProps.children,a),ec(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Ue&&((u=o=hn)&&(o=sy(o,n.type,n.pendingProps,Ni),o!==null?(n.stateNode=o,kn=n,hn=Li(o.firstChild),Ni=!1,u=!0):u=!1),u||Qa(n)),re(n),u=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,o=f.children,Sh(u,f)?o=null:_!==null&&Sh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=xf(e,n,SS,null,null,a),Ko._currentValue=u),ec(e,n),Wn(e,n,o,a),n.child;case 6:return e===null&&Ue&&((e=a=hn)&&(a=ry(a,n.pendingProps,Ni),a!==null?(n.stateNode=a,kn=n,hn=null,e=!0):e=!1),e||Qa(n)),null;case 13:return G0(e,n,a);case 4:return Rt(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Gs(n,null,o,a):Wn(e,n,o,a),n.child;case 11:return N0(e,n,n.type,n.pendingProps,a);case 7:return Wn(e,n,n.pendingProps,a),n.child;case 8:return Wn(e,n,n.pendingProps.children,a),n.child;case 12:return Wn(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Ja(n,n.type,o.value),Wn(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,Is(n),u=Xn(u),o=o(u),n.flags|=1,Wn(e,n,o,a),n.child;case 14:return U0(e,n,n.type,n.pendingProps,a);case 15:return L0(e,n,n.type,n.pendingProps,a);case 19:return V0(e,n,a);case 31:return CS(e,n,a);case 22:return O0(e,n,a,n.pendingProps);case 24:return Is(n),o=Xn(Rn),e===null?(u=cf(),u===null&&(u=fn,f=of(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},ff(n),Ja(n,Rn,u)):((e.lanes&a)!==0&&(hf(e,n),Do(n,null,null,a),wo()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ja(n,Rn,o)):(o=f.cache,Ja(n,Rn,o),o!==u.cache&&rf(n,[Rn],a,!0))),Wn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Aa(e){e.flags|=4}function Yf(e,n,a,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(gg())e.flags|=8192;else throw Fs=Gl,uf}else e.flags&=-16777217}function X0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!s_(n))if(gg())e.flags|=8192;else throw Fs=Gl,uf}function ic(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Et():536870912,e.lanes|=n,Cr|=n)}function Io(e,n){if(!Ue)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function dn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function DS(e,n,a){var o=n.pendingProps;switch(tf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(n),null;case 1:return dn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ma(Rn),qt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(mr(n)?Aa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,nf())),dn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Aa(n),f!==null?(dn(n),X0(n,f)):(dn(n),Yf(n,u,null,o,a))):f?f!==e.memoizedState?(Aa(n),dn(n),X0(n,f)):(dn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Aa(n),dn(n),Yf(n,u,e,o,a)),null;case 27:if(ie(n),a=ot.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Aa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),null}e=Nt.current,mr(n)?Em(n):(e=Qg(u,o,a),n.stateNode=e,Aa(n))}return dn(n),null;case 5:if(ie(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Aa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),null}if(f=Nt.current,mr(n))Em(n);else{var _=vc(ot.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?_.createElement("select",{is:o.is}):_.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?_.createElement(u,{is:o.is}):_.createElement(u)}}f[pt]=n,f[It]=o;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(qn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Aa(n)}}return dn(n),Yf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Aa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=ot.current,mr(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=kn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[pt]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Gg(e.nodeValue,a)),e||Qa(n,!0)}else e=vc(e).createTextNode(o),e[pt]=n,n.stateNode=e}return dn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=mr(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[pt]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),e=!1}else a=nf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Si(n),n):(Si(n),null);if((n.flags&128)!==0)throw Error(s(558))}return dn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=mr(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[pt]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),u=!1}else u=nf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Si(n),n):(Si(n),null)}return Si(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),ic(n,n.updateQueue),dn(n),null);case 4:return qt(),e===null&&mh(n.stateNode.containerInfo),dn(n),null;case 10:return Ma(n.type),dn(n),null;case 19:if(Q(Tn),o=n.memoizedState,o===null)return dn(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)Io(o,!1);else{if(Mn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Xl(e),f!==null){for(n.flags|=128,Io(o,!1),e=f.updateQueue,n.updateQueue=e,ic(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)vm(a,e),a=a.sibling;return Mt(Tn,Tn.current&1|2),Ue&&Sa(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&Dt()>lc&&(n.flags|=128,u=!0,Io(o,!1),n.lanes=4194304)}else{if(!u)if(e=Xl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,ic(n,e),Io(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!Ue)return dn(n),null}else 2*Dt()-o.renderingStartTime>lc&&a!==536870912&&(n.flags|=128,u=!0,Io(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Dt(),e.sibling=null,a=Tn.current,Mt(Tn,u?a&1|2:a&1),Ue&&Sa(n,o.treeForkCount),e):(dn(n),null);case 22:case 23:return Si(n),gf(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(dn(n),n.subtreeFlags&6&&(n.flags|=8192)):dn(n),a=n.updateQueue,a!==null&&ic(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&Q(zs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ma(Rn),dn(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function NS(e,n){switch(tf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ma(Rn),qt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ie(n),null;case 31:if(n.memoizedState!==null){if(Si(n),n.alternate===null)throw Error(s(340));Os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Si(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Q(Tn),null;case 4:return qt(),null;case 10:return Ma(n.type),null;case 22:case 23:return Si(n),gf(),e!==null&&Q(zs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ma(Rn),null;case 25:return null;default:return null}}function W0(e,n){switch(tf(n),n.tag){case 3:Ma(Rn),qt();break;case 26:case 27:case 5:ie(n);break;case 4:qt();break;case 31:n.memoizedState!==null&&Si(n);break;case 13:Si(n);break;case 19:Q(Tn);break;case 10:Ma(n.type);break;case 22:case 23:Si(n),gf(),e!==null&&Q(zs);break;case 24:Ma(Rn)}}function zo(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,_=a.inst;o=f(),_.destroy=o}a=a.next}while(a!==u)}}catch(C){$e(n,n.return,C)}}function as(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var _=o.inst,C=_.destroy;if(C!==void 0){_.destroy=void 0,u=n;var F=a,at=C;try{at()}catch(mt){$e(u,F,mt)}}}o=o.next}while(o!==f)}}catch(mt){$e(n,n.return,mt)}}function q0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Im(n,a)}catch(o){$e(e,e.return,o)}}}function Y0(e,n,a){a.props=Vs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){$e(e,n,o)}}function Bo(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){$e(e,n,u)}}function ia(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){$e(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){$e(e,n,u)}else a.current=null}function j0(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){$e(e,e.return,u)}}function jf(e,n,a){try{var o=e.stateNode;$S(o,e.type,a,n),o[It]=n}catch(u){$e(e,e.return,u)}}function Z0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fs(e.type)||e.tag===4}function Zf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Z0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Kf(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=_a));else if(o!==4&&(o===27&&fs(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(Kf(e,n,a),e=e.sibling;e!==null;)Kf(e,n,a),e=e.sibling}function ac(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&fs(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(ac(e,n,a),e=e.sibling;e!==null;)ac(e,n,a),e=e.sibling}function K0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);qn(n,o,a),n[pt]=e,n[It]=a}catch(f){$e(e,e.return,f)}}var Ra=!1,Dn=!1,Qf=!1,Q0=typeof WeakSet=="function"?WeakSet:Set,Hn=null;function US(e,n){if(e=e.containerInfo,vh=Tc,e=cm(e),ku(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var _=0,C=-1,F=-1,at=0,mt=0,yt=e,lt=null;e:for(;;){for(var ct;yt!==a||u!==0&&yt.nodeType!==3||(C=_+u),yt!==f||o!==0&&yt.nodeType!==3||(F=_+o),yt.nodeType===3&&(_+=yt.nodeValue.length),(ct=yt.firstChild)!==null;)lt=yt,yt=ct;for(;;){if(yt===e)break e;if(lt===a&&++at===u&&(C=_),lt===f&&++mt===o&&(F=_),(ct=yt.nextSibling)!==null)break;yt=lt,lt=yt.parentNode}yt=ct}a=C===-1||F===-1?null:{start:C,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(xh={focusedElem:e,selectionRange:a},Tc=!1,Hn=n;Hn!==null;)if(n=Hn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,Hn=e;else for(;Hn!==null;){switch(n=Hn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var te=Vs(a.type,u);e=o.getSnapshotBeforeUpdate(te,f),o.__reactInternalSnapshotBeforeUpdate=e}catch(ue){$e(a,a.return,ue)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Mh(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Mh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,Hn=e;break}Hn=n.return}}function J0(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:wa(e,a),o&4&&zo(5,a);break;case 1:if(wa(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){$e(a,a.return,_)}else{var u=Vs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){$e(a,a.return,_)}}o&64&&q0(a),o&512&&Bo(a,a.return);break;case 3:if(wa(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Im(e,n)}catch(_){$e(a,a.return,_)}}break;case 27:n===null&&o&4&&K0(a);case 26:case 5:wa(e,a),n===null&&o&4&&j0(a),o&512&&Bo(a,a.return);break;case 12:wa(e,a);break;case 31:wa(e,a),o&4&&eg(e,a);break;case 13:wa(e,a),o&4&&ng(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=HS.bind(null,a),oy(e,a))));break;case 22:if(o=a.memoizedState!==null||Ra,!o){n=n!==null&&n.memoizedState!==null||Dn,u=Ra;var f=Dn;Ra=o,(Dn=n)&&!f?Da(e,a,(a.subtreeFlags&8772)!==0):wa(e,a),Ra=u,Dn=f}break;case 30:break;default:wa(e,a)}}function $0(e){var n=e.alternate;n!==null&&(e.alternate=null,$0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ln(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _n=null,li=!1;function Ca(e,n,a){for(a=a.child;a!==null;)tg(e,n,a),a=a.sibling}function tg(e,n,a){if(ht&&typeof ht.onCommitFiberUnmount=="function")try{ht.onCommitFiberUnmount(ut,a)}catch{}switch(a.tag){case 26:Dn||ia(a,n),Ca(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Dn||ia(a,n);var o=_n,u=li;fs(a.type)&&(_n=a.stateNode,li=!1),Ca(e,n,a),Yo(a.stateNode),_n=o,li=u;break;case 5:Dn||ia(a,n);case 6:if(o=_n,u=li,_n=null,Ca(e,n,a),_n=o,li=u,_n!==null)if(li)try{(_n.nodeType===9?_n.body:_n.nodeName==="HTML"?_n.ownerDocument.body:_n).removeChild(a.stateNode)}catch(f){$e(a,n,f)}else try{_n.removeChild(a.stateNode)}catch(f){$e(a,n,f)}break;case 18:_n!==null&&(li?(e=_n,qg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ir(e)):qg(_n,a.stateNode));break;case 4:o=_n,u=li,_n=a.stateNode.containerInfo,li=!0,Ca(e,n,a),_n=o,li=u;break;case 0:case 11:case 14:case 15:as(2,a,n),Dn||as(4,a,n),Ca(e,n,a);break;case 1:Dn||(ia(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Y0(a,n,o)),Ca(e,n,a);break;case 21:Ca(e,n,a);break;case 22:Dn=(o=Dn)||a.memoizedState!==null,Ca(e,n,a),Dn=o;break;default:Ca(e,n,a)}}function eg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ir(e)}catch(a){$e(n,n.return,a)}}}function ng(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ir(e)}catch(a){$e(n,n.return,a)}}function LS(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Q0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Q0),n;default:throw Error(s(435,e.tag))}}function sc(e,n){var a=LS(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=VS.bind(null,e,o);o.then(u,u)}})}function ci(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=e,_=n,C=_;t:for(;C!==null;){switch(C.tag){case 27:if(fs(C.type)){_n=C.stateNode,li=!1;break t}break;case 5:_n=C.stateNode,li=!1;break t;case 3:case 4:_n=C.stateNode.containerInfo,li=!0;break t}C=C.return}if(_n===null)throw Error(s(160));tg(f,_,u),_n=null,li=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)ig(n,e),n=n.sibling}var Xi=null;function ig(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ci(n,e),ui(e),o&4&&(as(3,e,e.return),zo(3,e),as(5,e,e.return));break;case 1:ci(n,e),ui(e),o&512&&(Dn||a===null||ia(a,a.return)),o&64&&Ra&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Xi;if(ci(n,e),ui(e),o&512&&(Dn||a===null||ia(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Ve]||f[pt]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),qn(f,o,a),f[pt]=e,je(f),o=f;break t;case"link":var _=i_("link","href",u).get(o+(a.href||""));if(_){for(var C=0;C<_.length;C++)if(f=_[C],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(C,1);break e}}f=u.createElement(o),qn(f,o,a),u.head.appendChild(f);break;case"meta":if(_=i_("meta","content",u).get(o+(a.content||""))){for(C=0;C<_.length;C++)if(f=_[C],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(C,1);break e}}f=u.createElement(o),qn(f,o,a),u.head.appendChild(f);break;default:throw Error(s(468,o))}f[pt]=e,je(f),o=f}e.stateNode=o}else a_(u,e.type,e.stateNode);else e.stateNode=n_(u,o,e.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?a_(u,e.type,e.stateNode):n_(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&jf(e,e.memoizedProps,a.memoizedProps)}break;case 27:ci(n,e),ui(e),o&512&&(Dn||a===null||ia(a,a.return)),a!==null&&o&4&&jf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ci(n,e),ui(e),o&512&&(Dn||a===null||ia(a,a.return)),e.flags&32){u=e.stateNode;try{gi(u,"")}catch(te){$e(e,e.return,te)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,jf(e,u,a!==null?a.memoizedProps:u)),o&1024&&(Qf=!0);break;case 6:if(ci(n,e),ui(e),o&4){if(e.stateNode===null)throw Error(s(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(te){$e(e,e.return,te)}}break;case 3:if(yc=null,u=Xi,Xi=xc(n.containerInfo),ci(n,e),Xi=u,ui(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Ir(n.containerInfo)}catch(te){$e(e,e.return,te)}Qf&&(Qf=!1,ag(e));break;case 4:o=Xi,Xi=xc(e.stateNode.containerInfo),ci(n,e),ui(e),Xi=o;break;case 12:ci(n,e),ui(e);break;case 31:ci(n,e),ui(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,sc(e,o)));break;case 13:ci(n,e),ui(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(oc=Dt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,sc(e,o)));break;case 22:u=e.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,at=Ra,mt=Dn;if(Ra=at||u,Dn=mt||F,ci(n,e),Dn=mt,Ra=at,ui(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||Ra||Dn||ks(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{C=F.stateNode;var yt=F.memoizedProps.style,lt=yt!=null&&yt.hasOwnProperty("display")?yt.display:null;C.style.display=lt==null||typeof lt=="boolean"?"":(""+lt).trim()}}catch(te){$e(F,F.return,te)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(te){$e(F,F.return,te)}}}else if(n.tag===18){if(a===null){F=n;try{var ct=F.stateNode;u?Yg(ct,!0):Yg(F.stateNode,!1)}catch(te){$e(F,F.return,te)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,sc(e,a))));break;case 19:ci(n,e),ui(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,sc(e,o)));break;case 30:break;case 21:break;default:ci(n,e),ui(e)}}function ui(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Z0(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=Zf(e);ac(e,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(gi(_,""),a.flags&=-33);var C=Zf(e);ac(e,C,_);break;case 3:case 4:var F=a.stateNode.containerInfo,at=Zf(e);Kf(e,at,F);break;default:throw Error(s(161))}}catch(mt){$e(e,e.return,mt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function ag(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;ag(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function wa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)J0(e,n.alternate,n),n=n.sibling}function ks(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:as(4,n,n.return),ks(n);break;case 1:ia(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Y0(n,n.return,a),ks(n);break;case 27:Yo(n.stateNode);case 26:case 5:ia(n,n.return),ks(n);break;case 22:n.memoizedState===null&&ks(n);break;case 30:ks(n);break;default:ks(n)}e=e.sibling}}function Da(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:Da(u,f,a),zo(4,f);break;case 1:if(Da(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(at){$e(o,o.return,at)}if(o=f,u=o.updateQueue,u!==null){var C=o.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)Pm(F[u],C)}catch(at){$e(o,o.return,at)}}a&&_&64&&q0(f),Bo(f,f.return);break;case 27:K0(f);case 26:case 5:Da(u,f,a),a&&o===null&&_&4&&j0(f),Bo(f,f.return);break;case 12:Da(u,f,a);break;case 31:Da(u,f,a),a&&_&4&&eg(u,f);break;case 13:Da(u,f,a),a&&_&4&&ng(u,f);break;case 22:f.memoizedState===null&&Da(u,f,a),Bo(f,f.return);break;case 30:break;default:Da(u,f,a)}n=n.sibling}}function Jf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&bo(a))}function $f(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&bo(e))}function Wi(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)sg(e,n,a,o),n=n.sibling}function sg(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Wi(e,n,a,o),u&2048&&zo(9,n);break;case 1:Wi(e,n,a,o);break;case 3:Wi(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&bo(e)));break;case 12:if(u&2048){Wi(e,n,a,o),e=n.stateNode;try{var f=n.memoizedProps,_=f.id,C=f.onPostCommit;typeof C=="function"&&C(_,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){$e(n,n.return,F)}}else Wi(e,n,a,o);break;case 31:Wi(e,n,a,o);break;case 13:Wi(e,n,a,o);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?Wi(e,n,a,o):Fo(e,n):f._visibility&2?Wi(e,n,a,o):(f._visibility|=2,Tr(e,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Jf(_,n);break;case 24:Wi(e,n,a,o),u&2048&&$f(n.alternate,n);break;default:Wi(e,n,a,o)}}function Tr(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,C=a,F=o,at=_.flags;switch(_.tag){case 0:case 11:case 15:Tr(f,_,C,F,u),zo(8,_);break;case 23:break;case 22:var mt=_.stateNode;_.memoizedState!==null?mt._visibility&2?Tr(f,_,C,F,u):Fo(f,_):(mt._visibility|=2,Tr(f,_,C,F,u)),u&&at&2048&&Jf(_.alternate,_);break;case 24:Tr(f,_,C,F,u),u&&at&2048&&$f(_.alternate,_);break;default:Tr(f,_,C,F,u)}n=n.sibling}}function Fo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:Fo(a,o),u&2048&&Jf(o.alternate,o);break;case 24:Fo(a,o),u&2048&&$f(o.alternate,o);break;default:Fo(a,o)}n=n.sibling}}var Go=8192;function Ar(e,n,a){if(e.subtreeFlags&Go)for(e=e.child;e!==null;)rg(e,n,a),e=e.sibling}function rg(e,n,a){switch(e.tag){case 26:Ar(e,n,a),e.flags&Go&&e.memoizedState!==null&&xy(a,Xi,e.memoizedState,e.memoizedProps);break;case 5:Ar(e,n,a);break;case 3:case 4:var o=Xi;Xi=xc(e.stateNode.containerInfo),Ar(e,n,a),Xi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Go,Go=16777216,Ar(e,n,a),Go=o):Ar(e,n,a));break;default:Ar(e,n,a)}}function og(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Ho(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Hn=o,cg(o,e)}og(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lg(e),e=e.sibling}function lg(e){switch(e.tag){case 0:case 11:case 15:Ho(e),e.flags&2048&&as(9,e,e.return);break;case 3:Ho(e);break;case 12:Ho(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,rc(e)):Ho(e);break;default:Ho(e)}}function rc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Hn=o,cg(o,e)}og(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:as(8,n,n.return),rc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,rc(n));break;default:rc(n)}e=e.sibling}}function cg(e,n){for(;Hn!==null;){var a=Hn;switch(a.tag){case 0:case 11:case 15:as(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:bo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Hn=o;else t:for(a=e;Hn!==null;){o=Hn;var u=o.sibling,f=o.return;if($0(o),o===a){Hn=null;break t}if(u!==null){u.return=f,Hn=u;break t}Hn=f}}}var OS={getCacheForType:function(e){var n=Xn(Rn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Xn(Rn).controller.signal}},PS=typeof WeakMap=="function"?WeakMap:Map,ke=0,fn=null,Ae=null,De=0,Je=0,yi=null,ss=!1,Rr=!1,th=!1,Na=0,Mn=0,rs=0,Xs=0,eh=0,Mi=0,Cr=0,Vo=null,fi=null,nh=!1,oc=0,ug=0,lc=1/0,cc=null,os=null,zn=0,ls=null,wr=null,Ua=0,ih=0,ah=null,fg=null,ko=0,sh=null;function Ei(){return(ke&2)!==0&&De!==0?De&-De:L.T!==null?fh():Wa()}function hg(){if(Mi===0)if((De&536870912)===0||Ue){var e=ye;ye<<=1,(ye&3932160)===0&&(ye=262144),Mi=e}else Mi=536870912;return e=xi.current,e!==null&&(e.flags|=32),Mi}function hi(e,n,a){(e===fn&&(Je===2||Je===9)||e.cancelPendingCommit!==null)&&(Dr(e,0),cs(e,De,Mi,!1)),ce(e,a),((ke&2)===0||e!==fn)&&(e===fn&&((ke&2)===0&&(Xs|=a),Mn===4&&cs(e,De,Mi,!1)),aa(e))}function dg(e,n,a){if((ke&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Xt(e,n),u=o?BS(e,n):oh(e,n,!0),f=o;do{if(u===0){Rr&&!o&&cs(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!IS(a)){u=oh(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var C=e;u=Vo;var F=C.current.memoizedState.isDehydrated;if(F&&(Dr(C,_).flags|=256),_=oh(C,_,!1),_!==2){if(th&&!F){C.errorRecoveryDisabledLanes|=f,Xs|=f,u=4;break t}f=fi,fi=u,f!==null&&(fi===null?fi=f:fi.push.apply(fi,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Dr(e,0),cs(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:cs(o,n,Mi,!ss);break t;case 2:fi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=oc+300-Dt(),10<u)){if(cs(o,n,Mi,!ss),dt(o,0,!0)!==0)break t;Ua=n,o.timeoutHandle=Xg(pg.bind(null,o,a,fi,cc,nh,n,Mi,Xs,Cr,ss,f,"Throttled",-0,0),u);break t}pg(o,a,fi,cc,nh,n,Mi,Xs,Cr,ss,f,null,-0,0)}}break}while(!0);aa(e)}function pg(e,n,a,o,u,f,_,C,F,at,mt,yt,lt,ct){if(e.timeoutHandle=-1,yt=n.subtreeFlags,yt&8192||(yt&16785408)===16785408){yt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_a},rg(n,f,yt);var te=(f&62914560)===f?oc-Dt():(f&4194048)===f?ug-Dt():0;if(te=Sy(yt,te),te!==null){Ua=f,e.cancelPendingCommit=te(Mg.bind(null,e,n,f,a,o,u,_,C,F,mt,yt,null,lt,ct)),cs(e,f,_,!at);return}}Mg(e,n,f,a,o,u,_,C,F)}function IS(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!_i(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cs(e,n,a,o){n&=~eh,n&=~Xs,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-Gt(u),_=1<<f;o[f]=-1,u&=~_}a!==0&&Pe(e,a,n)}function uc(){return(ke&6)===0?(Xo(0),!1):!0}function rh(){if(Ae!==null){if(Je===0)var e=Ae.return;else e=Ae,ya=Ps=null,Mf(e),Sr=null,Ao=0,e=Ae;for(;e!==null;)W0(e.alternate,e),e=e.return;Ae=null}}function Dr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,ny(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ua=0,rh(),fn=e,Ae=a=xa(e.current,null),De=n,Je=0,yi=null,ss=!1,Rr=Xt(e,n),th=!1,Cr=Mi=eh=Xs=rs=Mn=0,fi=Vo=null,nh=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-Gt(o),f=1<<u;n|=e[u],o&=~f}return Na=n,Nl(),a}function mg(e,n){_e=null,L.H=Oo,n===xr||n===Fl?(n=Nm(),Je=3):n===uf?(n=Nm(),Je=4):Je=n===Bf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,yi=n,Ae===null&&(Mn=1,$l(e,Ci(n,e.current)))}function gg(){var e=xi.current;return e===null?!0:(De&4194048)===De?Ui===null:(De&62914560)===De||(De&536870912)!==0?e===Ui:!1}function _g(){var e=L.H;return L.H=Oo,e===null?Oo:e}function vg(){var e=L.A;return L.A=OS,e}function fc(){Mn=4,ss||(De&4194048)!==De&&xi.current!==null||(Rr=!0),(rs&134217727)===0&&(Xs&134217727)===0||fn===null||cs(fn,De,Mi,!1)}function oh(e,n,a){var o=ke;ke|=2;var u=_g(),f=vg();(fn!==e||De!==n)&&(cc=null,Dr(e,n)),n=!1;var _=Mn;t:do try{if(Je!==0&&Ae!==null){var C=Ae,F=yi;switch(Je){case 8:rh(),_=6;break t;case 3:case 2:case 9:case 6:xi.current===null&&(n=!0);var at=Je;if(Je=0,yi=null,Nr(e,C,F,at),a&&Rr){_=0;break t}break;default:at=Je,Je=0,yi=null,Nr(e,C,F,at)}}zS(),_=Mn;break}catch(mt){mg(e,mt)}while(!0);return n&&e.shellSuspendCounter++,ya=Ps=null,ke=o,L.H=u,L.A=f,Ae===null&&(fn=null,De=0,Nl()),_}function zS(){for(;Ae!==null;)xg(Ae)}function BS(e,n){var a=ke;ke|=2;var o=_g(),u=vg();fn!==e||De!==n?(cc=null,lc=Dt()+500,Dr(e,n)):Rr=Xt(e,n);t:do try{if(Je!==0&&Ae!==null){n=Ae;var f=yi;e:switch(Je){case 1:Je=0,yi=null,Nr(e,n,f,1);break;case 2:case 9:if(wm(f)){Je=0,yi=null,Sg(n);break}n=function(){Je!==2&&Je!==9||fn!==e||(Je=7),aa(e)},f.then(n,n);break t;case 3:Je=7;break t;case 4:Je=5;break t;case 7:wm(f)?(Je=0,yi=null,Sg(n)):(Je=0,yi=null,Nr(e,n,f,7));break;case 5:var _=null;switch(Ae.tag){case 26:_=Ae.memoizedState;case 5:case 27:var C=Ae;if(_?s_(_):C.stateNode.complete){Je=0,yi=null;var F=C.sibling;if(F!==null)Ae=F;else{var at=C.return;at!==null?(Ae=at,hc(at)):Ae=null}break e}}Je=0,yi=null,Nr(e,n,f,5);break;case 6:Je=0,yi=null,Nr(e,n,f,6);break;case 8:rh(),Mn=6;break t;default:throw Error(s(462))}}FS();break}catch(mt){mg(e,mt)}while(!0);return ya=Ps=null,L.H=o,L.A=u,ke=a,Ae!==null?0:(fn=null,De=0,Nl(),Mn)}function FS(){for(;Ae!==null&&!Ee();)xg(Ae)}function xg(e){var n=k0(e.alternate,e,Na);e.memoizedProps=e.pendingProps,n===null?hc(e):Ae=n}function Sg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=z0(a,n,n.pendingProps,n.type,void 0,De);break;case 11:n=z0(a,n,n.pendingProps,n.type.render,n.ref,De);break;case 5:Mf(n);default:W0(a,n),n=Ae=vm(n,Na),n=k0(a,n,Na)}e.memoizedProps=e.pendingProps,n===null?hc(e):Ae=n}function Nr(e,n,a,o){ya=Ps=null,Mf(n),Sr=null,Ao=0;var u=n.return;try{if(RS(e,u,n,a,De)){Mn=1,$l(e,Ci(a,e.current)),Ae=null;return}}catch(f){if(u!==null)throw Ae=u,f;Mn=1,$l(e,Ci(a,e.current)),Ae=null;return}n.flags&32768?(Ue||o===1?e=!0:Rr||(De&536870912)!==0?e=!1:(ss=e=!0,(o===2||o===9||o===3||o===6)&&(o=xi.current,o!==null&&o.tag===13&&(o.flags|=16384))),yg(n,e)):hc(n)}function hc(e){var n=e;do{if((n.flags&32768)!==0){yg(n,ss);return}e=n.return;var a=DS(n.alternate,n,Na);if(a!==null){Ae=a;return}if(n=n.sibling,n!==null){Ae=n;return}Ae=n=e}while(n!==null);Mn===0&&(Mn=5)}function yg(e,n){do{var a=NS(e.alternate,e);if(a!==null){a.flags&=32767,Ae=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=a}while(e!==null);Mn=6,Ae=null}function Mg(e,n,a,o,u,f,_,C,F){e.cancelPendingCommit=null;do dc();while(zn!==0);if((ke&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=ju,cn(e,a,f,_,C,F),e===fn&&(Ae=fn=null,De=0),wr=n,ls=e,Ua=a,ih=f,ah=u,fg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,kS(Z,function(){return Rg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=L.T,L.T=null,u=z.p,z.p=2,_=ke,ke|=4;try{US(e,n,a)}finally{ke=_,z.p=u,L.T=o}}zn=1,Eg(),bg(),Tg()}}function Eg(){if(zn===1){zn=0;var e=ls,n=wr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=L.T,L.T=null;var o=z.p;z.p=2;var u=ke;ke|=4;try{ig(n,e);var f=xh,_=cm(e.containerInfo),C=f.focusedElem,F=f.selectionRange;if(_!==C&&C&&C.ownerDocument&&lm(C.ownerDocument.documentElement,C)){if(F!==null&&ku(C)){var at=F.start,mt=F.end;if(mt===void 0&&(mt=at),"selectionStart"in C)C.selectionStart=at,C.selectionEnd=Math.min(mt,C.value.length);else{var yt=C.ownerDocument||document,lt=yt&&yt.defaultView||window;if(lt.getSelection){var ct=lt.getSelection(),te=C.textContent.length,ue=Math.min(F.start,te),rn=F.end===void 0?ue:Math.min(F.end,te);!ct.extend&&ue>rn&&(_=rn,rn=ue,ue=_);var j=om(C,ue),k=om(C,rn);if(j&&k&&(ct.rangeCount!==1||ct.anchorNode!==j.node||ct.anchorOffset!==j.offset||ct.focusNode!==k.node||ct.focusOffset!==k.offset)){var it=yt.createRange();it.setStart(j.node,j.offset),ct.removeAllRanges(),ue>rn?(ct.addRange(it),ct.extend(k.node,k.offset)):(it.setEnd(k.node,k.offset),ct.addRange(it))}}}}for(yt=[],ct=C;ct=ct.parentNode;)ct.nodeType===1&&yt.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<yt.length;C++){var xt=yt[C];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}Tc=!!vh,xh=vh=null}finally{ke=u,z.p=o,L.T=a}}e.current=n,zn=2}}function bg(){if(zn===2){zn=0;var e=ls,n=wr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=L.T,L.T=null;var o=z.p;z.p=2;var u=ke;ke|=4;try{J0(e,n.alternate,n)}finally{ke=u,z.p=o,L.T=a}}zn=3}}function Tg(){if(zn===4||zn===3){zn=0,Ie();var e=ls,n=wr,a=Ua,o=fg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?zn=5:(zn=0,wr=ls=null,Ag(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(os=null),ga(a),n=n.stateNode,ht&&typeof ht.onCommitFiberRoot=="function")try{ht.onCommitFiberRoot(ut,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=L.T,u=z.p,z.p=2,L.T=null;try{for(var f=e.onRecoverableError,_=0;_<o.length;_++){var C=o[_];f(C.value,{componentStack:C.stack})}}finally{L.T=n,z.p=u}}(Ua&3)!==0&&dc(),aa(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===sh?ko++:(ko=0,sh=e):ko=0,Xo(0)}}function Ag(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,bo(n)))}function dc(){return Eg(),bg(),Tg(),Rg()}function Rg(){if(zn!==5)return!1;var e=ls,n=ih;ih=0;var a=ga(Ua),o=L.T,u=z.p;try{z.p=32>a?32:a,L.T=null,a=ah,ah=null;var f=ls,_=Ua;if(zn=0,wr=ls=null,Ua=0,(ke&6)!==0)throw Error(s(331));var C=ke;if(ke|=4,lg(f.current),sg(f,f.current,_,a),ke=C,Xo(0,!1),ht&&typeof ht.onPostCommitFiberRoot=="function")try{ht.onPostCommitFiberRoot(ut,f)}catch{}return!0}finally{z.p=u,L.T=o,Ag(e,n)}}function Cg(e,n,a){n=Ci(a,n),n=zf(e.stateNode,n,2),e=es(e,n,2),e!==null&&(ce(e,2),aa(e))}function $e(e,n,a){if(e.tag===3)Cg(e,e,a);else for(;n!==null;){if(n.tag===3){Cg(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(os===null||!os.has(o))){e=Ci(a,e),a=w0(2),o=es(n,a,2),o!==null&&(D0(a,o,n,e),ce(o,2),aa(o));break}}n=n.return}}function lh(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new PS;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(th=!0,u.add(a),e=GS.bind(null,e,n,a),n.then(e,e))}function GS(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,fn===e&&(De&a)===a&&(Mn===4||Mn===3&&(De&62914560)===De&&300>Dt()-oc?(ke&2)===0&&Dr(e,0):eh|=a,Cr===De&&(Cr=0)),aa(e)}function wg(e,n){n===0&&(n=Et()),e=Us(e,n),e!==null&&(ce(e,n),aa(e))}function HS(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),wg(e,a)}function VS(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),wg(e,a)}function kS(e,n){return X(e,n)}var pc=null,Ur=null,ch=!1,mc=!1,uh=!1,us=0;function aa(e){e!==Ur&&e.next===null&&(Ur===null?pc=Ur=e:Ur=Ur.next=e),mc=!0,ch||(ch=!0,WS())}function Xo(e,n){if(!uh&&mc){uh=!0;do for(var a=!1,o=pc;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var _=o.suspendedLanes,C=o.pingedLanes;f=(1<<31-Gt(42|e)+1)-1,f&=u&~(_&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Lg(o,f))}else f=De,f=dt(o,o===fn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Xt(o,f)||(a=!0,Lg(o,f));o=o.next}while(a);uh=!1}}function XS(){Dg()}function Dg(){mc=ch=!1;var e=0;us!==0&&ey()&&(e=us);for(var n=Dt(),a=null,o=pc;o!==null;){var u=o.next,f=Ng(o,n);f===0?(o.next=null,a===null?pc=u:a.next=u,u===null&&(Ur=a)):(a=o,(e!==0||(f&3)!==0)&&(mc=!0)),o=u}zn!==0&&zn!==5||Xo(e),us!==0&&(us=0)}function Ng(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-Gt(f),C=1<<_,F=u[_];F===-1?((C&a)===0||(C&o)!==0)&&(u[_]=Bt(C,n)):F<=n&&(e.expiredLanes|=C),f&=~C}if(n=fn,a=De,a=dt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Je===2||Je===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&qe(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Xt(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&qe(o),ga(a)){case 2:case 8:a=E;break;case 32:a=Z;break;case 268435456:a=At;break;default:a=Z}return o=Ug.bind(null,e),a=X(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&qe(o),e.callbackPriority=2,e.callbackNode=null,2}function Ug(e,n){if(zn!==0&&zn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(dc()&&e.callbackNode!==a)return null;var o=De;return o=dt(e,e===fn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(dg(e,o,n),Ng(e,Dt()),e.callbackNode!=null&&e.callbackNode===a?Ug.bind(null,e):null)}function Lg(e,n){if(dc())return null;dg(e,n,!0)}function WS(){iy(function(){(ke&6)!==0?X(D,XS):Dg()})}function fh(){if(us===0){var e=_r;e===0&&(e=le,le<<=1,(le&261888)===0&&(le=256)),us=e}return us}function Og(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Cs(""+e)}function Pg(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function qS(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=Og((u[It]||null).action),_=o.submitter;_&&(n=(n=_[It]||null)?Og(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var C=new Rl("action","action",null,o,u);e.push({event:C,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(us!==0){var F=_?Pg(u,_):new FormData(u);Nf(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(C.preventDefault(),F=_?Pg(u,_):new FormData(u),Nf(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var hh=0;hh<Yu.length;hh++){var dh=Yu[hh],YS=dh.toLowerCase(),jS=dh[0].toUpperCase()+dh.slice(1);ki(YS,"on"+jS)}ki(hm,"onAnimationEnd"),ki(dm,"onAnimationIteration"),ki(pm,"onAnimationStart"),ki("dblclick","onDoubleClick"),ki("focusin","onFocus"),ki("focusout","onBlur"),ki(uS,"onTransitionRun"),ki(fS,"onTransitionStart"),ki(hS,"onTransitionCancel"),ki(mm,"onTransitionEnd"),rt("onMouseEnter",["mouseout","mouseover"]),rt("onMouseLeave",["mouseout","mouseover"]),rt("onPointerEnter",["pointerout","pointerover"]),rt("onPointerLeave",["pointerout","pointerover"]),q("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),q("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),q("onBeforeInput",["compositionend","keypress","textInput","paste"]),q("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ZS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function Ig(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var _=o.length-1;0<=_;_--){var C=o[_],F=C.instance,at=C.currentTarget;if(C=C.listener,F!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=at;try{f(u)}catch(mt){Dl(mt)}u.currentTarget=null,f=F}else for(_=0;_<o.length;_++){if(C=o[_],F=C.instance,at=C.currentTarget,C=C.listener,F!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=at;try{f(u)}catch(mt){Dl(mt)}u.currentTarget=null,f=F}}}}function Re(e,n){var a=n[et];a===void 0&&(a=n[et]=new Set);var o=e+"__bubble";a.has(o)||(zg(n,e,2,!1),a.add(o))}function ph(e,n,a){var o=0;n&&(o|=4),zg(a,e,o,n)}var gc="_reactListening"+Math.random().toString(36).slice(2);function mh(e){if(!e[gc]){e[gc]=!0,sr.forEach(function(a){a!=="selectionchange"&&(ZS.has(a)||ph(a,!1,e),ph(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[gc]||(n[gc]=!0,ph("selectionchange",!1,n))}}function zg(e,n,a,o){switch(h_(n)){case 2:var u=Ey;break;case 8:u=by;break;default:u=Dh}a=u.bind(null,n,a,e),u=void 0,!Ou||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function gh(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var _=o.tag;if(_===3||_===4){var C=o.stateNode.containerInfo;if(C===u)break;if(_===4)for(_=o.return;_!==null;){var F=_.tag;if((F===3||F===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;C!==null;){if(_=Gn(C),_===null)return;if(F=_.tag,F===5||F===6||F===26||F===27){o=f=_;continue t}C=C.parentNode}}o=o.return}Vp(function(){var at=f,mt=Uu(a),yt=[];t:{var lt=gm.get(e);if(lt!==void 0){var ct=Rl,te=e;switch(e){case"keypress":if(Tl(a)===0)break t;case"keydown":case"keyup":ct=Vx;break;case"focusin":te="focus",ct=Bu;break;case"focusout":te="blur",ct=Bu;break;case"beforeblur":case"afterblur":ct=Bu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=Wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=Dx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=Wx;break;case hm:case dm:case pm:ct=Lx;break;case mm:ct=Yx;break;case"scroll":case"scrollend":ct=Cx;break;case"wheel":ct=Zx;break;case"copy":case"cut":case"paste":ct=Px;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=Yp;break;case"toggle":case"beforetoggle":ct=Qx}var ue=(n&4)!==0,rn=!ue&&(e==="scroll"||e==="scrollend"),j=ue?lt!==null?lt+"Capture":null:lt;ue=[];for(var k=at,it;k!==null;){var xt=k;if(it=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||it===null||j===null||(xt=ho(k,j),xt!=null&&ue.push(qo(k,xt,it))),rn)break;k=k.return}0<ue.length&&(lt=new ct(lt,te,null,a,mt),yt.push({event:lt,listeners:ue}))}}if((n&7)===0){t:{if(lt=e==="mouseover"||e==="pointerover",ct=e==="mouseout"||e==="pointerout",lt&&a!==Nu&&(te=a.relatedTarget||a.fromElement)&&(Gn(te)||te[wt]))break t;if((ct||lt)&&(lt=mt.window===mt?mt:(lt=mt.ownerDocument)?lt.defaultView||lt.parentWindow:window,ct?(te=a.relatedTarget||a.toElement,ct=at,te=te?Gn(te):null,te!==null&&(rn=c(te),ue=te.tag,te!==rn||ue!==5&&ue!==27&&ue!==6)&&(te=null)):(ct=null,te=at),ct!==te)){if(ue=Wp,xt="onMouseLeave",j="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(ue=Yp,xt="onPointerLeave",j="onPointerEnter",k="pointer"),rn=ct==null?lt:Pn(ct),it=te==null?lt:Pn(te),lt=new ue(xt,k+"leave",ct,a,mt),lt.target=rn,lt.relatedTarget=it,xt=null,Gn(mt)===at&&(ue=new ue(j,k+"enter",te,a,mt),ue.target=it,ue.relatedTarget=rn,xt=ue),rn=xt,ct&&te)e:{for(ue=KS,j=ct,k=te,it=0,xt=j;xt;xt=ue(xt))it++;xt=0;for(var se=k;se;se=ue(se))xt++;for(;0<it-xt;)j=ue(j),it--;for(;0<xt-it;)k=ue(k),xt--;for(;it--;){if(j===k||k!==null&&j===k.alternate){ue=j;break e}j=ue(j),k=ue(k)}ue=null}else ue=null;ct!==null&&Bg(yt,lt,ct,ue,!1),te!==null&&rn!==null&&Bg(yt,rn,te,ue,!0)}}t:{if(lt=at?Pn(at):window,ct=lt.nodeName&&lt.nodeName.toLowerCase(),ct==="select"||ct==="input"&&lt.type==="file")var Be=em;else if($p(lt))if(nm)Be=oS;else{Be=sS;var ee=aS}else ct=lt.nodeName,!ct||ct.toLowerCase()!=="input"||lt.type!=="checkbox"&&lt.type!=="radio"?at&&Xe(at.elementType)&&(Be=em):Be=rS;if(Be&&(Be=Be(e,at))){tm(yt,Be,a,mt);break t}ee&&ee(e,lt,at),e==="focusout"&&at&&lt.type==="number"&&at.memoizedProps.value!=null&&Te(lt,"number",lt.value)}switch(ee=at?Pn(at):window,e){case"focusin":($p(ee)||ee.contentEditable==="true")&&(cr=ee,Xu=at,yo=null);break;case"focusout":yo=Xu=cr=null;break;case"mousedown":Wu=!0;break;case"contextmenu":case"mouseup":case"dragend":Wu=!1,um(yt,a,mt);break;case"selectionchange":if(cS)break;case"keydown":case"keyup":um(yt,a,mt)}var ve;if(Gu)t:{switch(e){case"compositionstart":var Ne="onCompositionStart";break t;case"compositionend":Ne="onCompositionEnd";break t;case"compositionupdate":Ne="onCompositionUpdate";break t}Ne=void 0}else lr?Qp(e,a)&&(Ne="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Ne="onCompositionStart");Ne&&(jp&&a.locale!=="ko"&&(lr||Ne!=="onCompositionStart"?Ne==="onCompositionEnd"&&lr&&(ve=kp()):(ja=mt,Pu="value"in ja?ja.value:ja.textContent,lr=!0)),ee=_c(at,Ne),0<ee.length&&(Ne=new qp(Ne,e,null,a,mt),yt.push({event:Ne,listeners:ee}),ve?Ne.data=ve:(ve=Jp(a),ve!==null&&(Ne.data=ve)))),(ve=$x?tS(e,a):eS(e,a))&&(Ne=_c(at,"onBeforeInput"),0<Ne.length&&(ee=new qp("onBeforeInput","beforeinput",null,a,mt),yt.push({event:ee,listeners:Ne}),ee.data=ve)),qS(yt,e,at,a,mt)}Ig(yt,n)})}function qo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function _c(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=ho(e,a),u!=null&&o.unshift(qo(e,u,f)),u=ho(e,n),u!=null&&o.push(qo(e,u,f))),e.tag===3)return o;e=e.return}return[]}function KS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Bg(e,n,a,o,u){for(var f=n._reactName,_=[];a!==null&&a!==o;){var C=a,F=C.alternate,at=C.stateNode;if(C=C.tag,F!==null&&F===o)break;C!==5&&C!==26&&C!==27||at===null||(F=at,u?(at=ho(a,f),at!=null&&_.unshift(qo(a,at,F))):u||(at=ho(a,f),at!=null&&_.push(qo(a,at,F)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var QS=/\r\n?/g,JS=/\u0000|\uFFFD/g;function Fg(e){return(typeof e=="string"?e:""+e).replace(QS,`
`).replace(JS,"")}function Gg(e,n){return n=Fg(n),Fg(e)===n}function sn(e,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||gi(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&gi(e,""+o);break;case"className":$t(e,"class",o);break;case"tabIndex":$t(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":$t(e,a,o);break;case"style":Vi(e,o,f);break;case"data":if(n!=="object"){$t(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Cs(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&sn(e,n,"name",u.name,u,null),sn(e,n,"formEncType",u.formEncType,u,null),sn(e,n,"formMethod",u.formMethod,u,null),sn(e,n,"formTarget",u.formTarget,u,null)):(sn(e,n,"encType",u.encType,u,null),sn(e,n,"method",u.method,u,null),sn(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Cs(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=_a);break;case"onScroll":o!=null&&Re("scroll",e);break;case"onScrollEnd":o!=null&&Re("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Cs(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Re("beforetoggle",e),Re("toggle",e),kt(e,"popover",o);break;case"xlinkActuate":Jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Jt(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Jt(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Jt(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Jt(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":kt(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=ta.get(a)||a,kt(e,a,o))}}function _h(e,n,a,o,u,f){switch(a){case"style":Vi(e,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof o=="string"?gi(e,o):(typeof o=="number"||typeof o=="bigint")&&gi(e,""+o);break;case"onScroll":o!=null&&Re("scroll",e);break;case"onScrollEnd":o!=null&&Re("scrollend",e);break;case"onClick":o!=null&&(e.onclick=_a);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!A.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[It]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):kt(e,a,o)}}}function qn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",e),Re("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:sn(e,n,f,_,a,null)}}u&&sn(e,n,"srcSet",a.srcSet,a,null),o&&sn(e,n,"src",a.src,a,null);return;case"input":Re("invalid",e);var C=f=_=u=null,F=null,at=null;for(o in a)if(a.hasOwnProperty(o)){var mt=a[o];if(mt!=null)switch(o){case"name":u=mt;break;case"type":_=mt;break;case"checked":F=mt;break;case"defaultChecked":at=mt;break;case"value":f=mt;break;case"defaultValue":C=mt;break;case"children":case"dangerouslySetInnerHTML":if(mt!=null)throw Error(s(137,n));break;default:sn(e,n,o,mt,a,null)}}Qn(e,f,C,F,at,_,u,!1);return;case"select":Re("invalid",e),o=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(C=a[u],C!=null))switch(u){case"value":f=C;break;case"defaultValue":_=C;break;case"multiple":o=C;default:sn(e,n,u,C,a,null)}n=f,a=_,e.multiple=!!o,n!=null?In(e,!!o,n,!1):a!=null&&In(e,!!o,a,!0);return;case"textarea":Re("invalid",e),f=u=o=null;for(_ in a)if(a.hasOwnProperty(_)&&(C=a[_],C!=null))switch(_){case"value":o=C;break;case"defaultValue":u=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:sn(e,n,_,C,a,null)}Hi(e,o,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:sn(e,n,F,o,a,null)}return;case"dialog":Re("beforetoggle",e),Re("toggle",e),Re("cancel",e),Re("close",e);break;case"iframe":case"object":Re("load",e);break;case"video":case"audio":for(o=0;o<Wo.length;o++)Re(Wo[o],e);break;case"image":Re("error",e),Re("load",e);break;case"details":Re("toggle",e);break;case"embed":case"source":case"link":Re("error",e),Re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(at in a)if(a.hasOwnProperty(at)&&(o=a[at],o!=null))switch(at){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:sn(e,n,at,o,a,null)}return;default:if(Xe(n)){for(mt in a)a.hasOwnProperty(mt)&&(o=a[mt],o!==void 0&&_h(e,n,mt,o,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(o=a[C],o!=null&&sn(e,n,C,o,a,null))}function $S(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,C=null,F=null,at=null,mt=null;for(ct in a){var yt=a[ct];if(a.hasOwnProperty(ct)&&yt!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":F=yt;default:o.hasOwnProperty(ct)||sn(e,n,ct,null,o,yt)}}for(var lt in o){var ct=o[lt];if(yt=a[lt],o.hasOwnProperty(lt)&&(ct!=null||yt!=null))switch(lt){case"type":f=ct;break;case"name":u=ct;break;case"checked":at=ct;break;case"defaultChecked":mt=ct;break;case"value":_=ct;break;case"defaultValue":C=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:ct!==yt&&sn(e,n,lt,ct,o,yt)}}jt(e,_,C,F,at,mt,f,u);return;case"select":ct=_=C=lt=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":ct=F;default:o.hasOwnProperty(f)||sn(e,n,f,null,o,F)}for(u in o)if(f=o[u],F=a[u],o.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":lt=f;break;case"defaultValue":C=f;break;case"multiple":_=f;default:f!==F&&sn(e,n,u,f,o,F)}n=C,a=_,o=ct,lt!=null?In(e,!!a,lt,!1):!!o!=!!a&&(n!=null?In(e,!!a,n,!0):In(e,!!a,a?[]:"",!1));return;case"textarea":ct=lt=null;for(C in a)if(u=a[C],a.hasOwnProperty(C)&&u!=null&&!o.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:sn(e,n,C,null,o,u)}for(_ in o)if(u=o[_],f=a[_],o.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":lt=u;break;case"defaultValue":ct=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&sn(e,n,_,u,o,f)}mi(e,lt,ct);return;case"option":for(var te in a)if(lt=a[te],a.hasOwnProperty(te)&&lt!=null&&!o.hasOwnProperty(te))switch(te){case"selected":e.selected=!1;break;default:sn(e,n,te,null,o,lt)}for(F in o)if(lt=o[F],ct=a[F],o.hasOwnProperty(F)&&lt!==ct&&(lt!=null||ct!=null))switch(F){case"selected":e.selected=lt&&typeof lt!="function"&&typeof lt!="symbol";break;default:sn(e,n,F,lt,o,ct)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ue in a)lt=a[ue],a.hasOwnProperty(ue)&&lt!=null&&!o.hasOwnProperty(ue)&&sn(e,n,ue,null,o,lt);for(at in o)if(lt=o[at],ct=a[at],o.hasOwnProperty(at)&&lt!==ct&&(lt!=null||ct!=null))switch(at){case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:sn(e,n,at,lt,o,ct)}return;default:if(Xe(n)){for(var rn in a)lt=a[rn],a.hasOwnProperty(rn)&&lt!==void 0&&!o.hasOwnProperty(rn)&&_h(e,n,rn,void 0,o,lt);for(mt in o)lt=o[mt],ct=a[mt],!o.hasOwnProperty(mt)||lt===ct||lt===void 0&&ct===void 0||_h(e,n,mt,lt,o,ct);return}}for(var j in a)lt=a[j],a.hasOwnProperty(j)&&lt!=null&&!o.hasOwnProperty(j)&&sn(e,n,j,null,o,lt);for(yt in o)lt=o[yt],ct=a[yt],!o.hasOwnProperty(yt)||lt===ct||lt==null&&ct==null||sn(e,n,yt,lt,o,ct)}function Hg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ty(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,_=u.initiatorType,C=u.duration;if(f&&C&&Hg(_)){for(_=0,C=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],at=F.startTime;if(at>C)break;var mt=F.transferSize,yt=F.initiatorType;mt&&Hg(yt)&&(F=F.responseEnd,_+=mt*(F<C?1:(C-at)/(F-at)))}if(--o,n+=8*(f+_)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var vh=null,xh=null;function vc(e){return e.nodeType===9?e:e.ownerDocument}function Vg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Sh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var yh=null;function ey(){var e=window.event;return e&&e.type==="popstate"?e===yh?!1:(yh=e,!0):(yh=null,!1)}var Xg=typeof setTimeout=="function"?setTimeout:void 0,ny=typeof clearTimeout=="function"?clearTimeout:void 0,Wg=typeof Promise=="function"?Promise:void 0,iy=typeof queueMicrotask=="function"?queueMicrotask:typeof Wg<"u"?function(e){return Wg.resolve(null).then(e).catch(ay)}:Xg;function ay(e){setTimeout(function(){throw e})}function fs(e){return e==="head"}function qg(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),Ir(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Yo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Yo(a);for(var f=a.firstChild;f;){var _=f.nextSibling,C=f.nodeName;f[Ve]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Yo(e.ownerDocument.body);a=u}while(a);Ir(n)}function Yg(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Mh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Mh(a),Ln(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function sy(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Ve])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Li(e.nextSibling),e===null)break}return null}function ry(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Li(e.nextSibling),e===null))return null;return e}function jg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Li(e.nextSibling),e===null))return null;return e}function Eh(e){return e.data==="$?"||e.data==="$~"}function bh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function oy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Li(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Th=null;function Zg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Li(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Kg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Qg(e,n,a){switch(n=vc(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Yo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ln(e)}var Oi=new Map,Jg=new Set;function xc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var La=z.d;z.d={f:ly,r:cy,D:uy,C:fy,L:hy,m:dy,X:my,S:py,M:gy};function ly(){var e=La.f(),n=uc();return e||n}function cy(e){var n=On(e);n!==null&&n.tag===5&&n.type==="form"?m0(n):La.r(e)}var Lr=typeof document>"u"?null:document;function $g(e,n,a){var o=Lr;if(o&&typeof n=="string"&&n){var u=Ke(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Jg.has(u)||(Jg.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),qn(n,"link",e),je(n),o.head.appendChild(n)))}}function uy(e){La.D(e),$g("dns-prefetch",e,null)}function fy(e,n){La.C(e,n),$g("preconnect",e,n)}function hy(e,n,a){La.L(e,n,a);var o=Lr;if(o&&e&&n){var u='link[rel="preload"][as="'+Ke(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ke(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ke(a.imageSizes)+'"]')):u+='[href="'+Ke(e)+'"]';var f=u;switch(n){case"style":f=Or(e);break;case"script":f=Pr(e)}Oi.has(f)||(e=S({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Oi.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(jo(f))||n==="script"&&o.querySelector(Zo(f))||(n=o.createElement("link"),qn(n,"link",e),je(n),o.head.appendChild(n)))}}function dy(e,n){La.m(e,n);var a=Lr;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ke(o)+'"][href="'+Ke(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Pr(e)}if(!Oi.has(f)&&(e=S({rel:"modulepreload",href:e},n),Oi.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Zo(f)))return}o=a.createElement("link"),qn(o,"link",e),je(o),a.head.appendChild(o)}}}function py(e,n,a){La.S(e,n,a);var o=Lr;if(o&&e){var u=Kn(o).hoistableStyles,f=Or(e);n=n||"default";var _=u.get(f);if(!_){var C={loading:0,preload:null};if(_=o.querySelector(jo(f)))C.loading=5;else{e=S({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Oi.get(f))&&Ah(e,a);var F=_=o.createElement("link");je(F),qn(F,"link",e),F._p=new Promise(function(at,mt){F.onload=at,F.onerror=mt}),F.addEventListener("load",function(){C.loading|=1}),F.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Sc(_,n,o)}_={type:"stylesheet",instance:_,count:1,state:C},u.set(f,_)}}}function my(e,n){La.X(e,n);var a=Lr;if(a&&e){var o=Kn(a).hoistableScripts,u=Pr(e),f=o.get(u);f||(f=a.querySelector(Zo(u)),f||(e=S({src:e,async:!0},n),(n=Oi.get(u))&&Rh(e,n),f=a.createElement("script"),je(f),qn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function gy(e,n){La.M(e,n);var a=Lr;if(a&&e){var o=Kn(a).hoistableScripts,u=Pr(e),f=o.get(u);f||(f=a.querySelector(Zo(u)),f||(e=S({src:e,async:!0,type:"module"},n),(n=Oi.get(u))&&Rh(e,n),f=a.createElement("script"),je(f),qn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function t_(e,n,a,o){var u=(u=ot.current)?xc(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Or(a.href),a=Kn(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Or(a.href);var f=Kn(u).hoistableStyles,_=f.get(e);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=u.querySelector(jo(e)))&&!f._p&&(_.instance=f,_.state.loading=5),Oi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Oi.set(e,a),f||_y(u,e,a,_.state))),n&&o===null)throw Error(s(528,""));return _}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Pr(a),a=Kn(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Or(e){return'href="'+Ke(e)+'"'}function jo(e){return'link[rel="stylesheet"]['+e+"]"}function e_(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function _y(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),qn(n,"link",a),je(n),e.head.appendChild(n))}function Pr(e){return'[src="'+Ke(e)+'"]'}function Zo(e){return"script[async]"+e}function n_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Ke(a.href)+'"]');if(o)return n.instance=o,je(o),o;var u=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),je(o),qn(o,"style",u),Sc(o,a.precedence,e),n.instance=o;case"stylesheet":u=Or(a.href);var f=e.querySelector(jo(u));if(f)return n.state.loading|=4,n.instance=f,je(f),f;o=e_(a),(u=Oi.get(u))&&Ah(o,u),f=(e.ownerDocument||e).createElement("link"),je(f);var _=f;return _._p=new Promise(function(C,F){_.onload=C,_.onerror=F}),qn(f,"link",o),n.state.loading|=4,Sc(f,a.precedence,e),n.instance=f;case"script":return f=Pr(a.src),(u=e.querySelector(Zo(f)))?(n.instance=u,je(u),u):(o=a,(u=Oi.get(f))&&(o=S({},a),Rh(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),je(u),qn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Sc(o,a.precedence,e));return n.instance}function Sc(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,_=0;_<o.length;_++){var C=o[_];if(C.dataset.precedence===n)f=C;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Ah(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Rh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var yc=null;function i_(e,n,a){if(yc===null){var o=new Map,u=yc=new Map;u.set(a,o)}else u=yc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Ve]||f[pt]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var C=o.get(_);C?C.push(f):o.set(_,[f])}}return o}function a_(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function vy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function s_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function xy(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Or(o.href),f=n.querySelector(jo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Mc.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,je(f);return}f=n.ownerDocument||n,o=e_(o),(u=Oi.get(u))&&Ah(o,u),f=f.createElement("link"),je(f);var _=f;_._p=new Promise(function(C,F){_.onload=C,_.onerror=F}),qn(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Mc.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ch=0;function Sy(e,n){return e.stylesheets&&e.count===0&&bc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&bc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Ch===0&&(Ch=62500*ty());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&bc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Ch?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Mc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)bc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ec=null;function bc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ec=new Map,n.forEach(yy,e),Ec=null,Mc.call(e))}function yy(e,n){if(!(n.state.loading&4)){var a=Ec.get(e);if(a)var o=a.get(null);else{a=new Map,Ec.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),o=_)}o&&a.set(null,o)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||o,f===o&&a.set(null,u),a.set(_,u),this.count++,o=Mc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Ko={$$typeof:N,Provider:null,Consumer:null,_currentValue:nt,_currentValue2:nt,_threadCount:0};function My(e,n,a,o,u,f,_,C,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qt(0),this.hiddenUpdates=Qt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function r_(e,n,a,o,u,f,_,C,F,at,mt,yt){return e=new My(e,n,a,_,F,at,mt,yt,C),n=1,f===!0&&(n|=24),f=vi(3,null,null,n),e.current=f,f.stateNode=e,n=of(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},ff(f),e}function o_(e){return e?(e=hr,e):hr}function l_(e,n,a,o,u,f){u=o_(u),o.context===null?o.context=u:o.pendingContext=u,o=ts(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=es(e,o,n),a!==null&&(hi(a,e,n),Co(a,e,n))}function c_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function wh(e,n){c_(e,n),(e=e.alternate)&&c_(e,n)}function u_(e){if(e.tag===13||e.tag===31){var n=Us(e,67108864);n!==null&&hi(n,e,67108864),wh(e,67108864)}}function f_(e){if(e.tag===13||e.tag===31){var n=Ei();n=Gi(n);var a=Us(e,n);a!==null&&hi(a,e,n),wh(e,n)}}var Tc=!0;function Ey(e,n,a,o){var u=L.T;L.T=null;var f=z.p;try{z.p=2,Dh(e,n,a,o)}finally{z.p=f,L.T=u}}function by(e,n,a,o){var u=L.T;L.T=null;var f=z.p;try{z.p=8,Dh(e,n,a,o)}finally{z.p=f,L.T=u}}function Dh(e,n,a,o){if(Tc){var u=Nh(o);if(u===null)gh(e,n,o,Ac,a),d_(e,o);else if(Ay(u,e,n,a,o))o.stopPropagation();else if(d_(e,o),n&4&&-1<Ty.indexOf(e)){for(;u!==null;){var f=On(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Ct(f.pendingLanes);if(_!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;_;){var F=1<<31-Gt(_);C.entanglements[1]|=F,_&=~F}aa(f),(ke&6)===0&&(lc=Dt()+500,Xo(0))}}break;case 31:case 13:C=Us(f,2),C!==null&&hi(C,f,2),uc(),wh(f,2)}if(f=Nh(o),f===null&&gh(e,n,o,Ac,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else gh(e,n,o,null,a)}}function Nh(e){return e=Uu(e),Uh(e)}var Ac=null;function Uh(e){if(Ac=null,e=Gn(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ac=e,null}function h_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ye()){case D:return 2;case E:return 8;case Z:case _t:return 32;case At:return 268435456;default:return 32}default:return 32}}var Lh=!1,hs=null,ds=null,ps=null,Qo=new Map,Jo=new Map,ms=[],Ty="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function d_(e,n){switch(e){case"focusin":case"focusout":hs=null;break;case"dragenter":case"dragleave":ds=null;break;case"mouseover":case"mouseout":ps=null;break;case"pointerover":case"pointerout":Qo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jo.delete(n.pointerId)}}function $o(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=On(n),n!==null&&u_(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Ay(e,n,a,o,u){switch(n){case"focusin":return hs=$o(hs,e,n,a,o,u),!0;case"dragenter":return ds=$o(ds,e,n,a,o,u),!0;case"mouseover":return ps=$o(ps,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return Qo.set(f,$o(Qo.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,Jo.set(f,$o(Jo.get(f)||null,e,n,a,o,u)),!0}return!1}function p_(e){var n=Gn(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,qa(e.priority,function(){f_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,qa(e.priority,function(){f_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Nh(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Nu=o,a.target.dispatchEvent(o),Nu=null}else return n=On(a),n!==null&&u_(n),e.blockedOn=a,!1;n.shift()}return!0}function m_(e,n,a){Rc(e)&&a.delete(n)}function Ry(){Lh=!1,hs!==null&&Rc(hs)&&(hs=null),ds!==null&&Rc(ds)&&(ds=null),ps!==null&&Rc(ps)&&(ps=null),Qo.forEach(m_),Jo.forEach(m_)}function Cc(e,n){e.blockedOn===n&&(e.blockedOn=null,Lh||(Lh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Ry)))}var wc=null;function g_(e){wc!==e&&(wc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){wc===e&&(wc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(Uh(o||a)===null)continue;break}var f=On(a);f!==null&&(e.splice(n,3),n-=3,Nf(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Ir(e){function n(F){return Cc(F,e)}hs!==null&&Cc(hs,e),ds!==null&&Cc(ds,e),ps!==null&&Cc(ps,e),Qo.forEach(n),Jo.forEach(n);for(var a=0;a<ms.length;a++){var o=ms[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<ms.length&&(a=ms[0],a.blockedOn===null);)p_(a),a.blockedOn===null&&ms.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],_=u[It]||null;if(typeof f=="function")_||g_(a);else if(_){var C=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[It]||null)C=_.formAction;else if(Uh(u)!==null)continue}else C=_.action;typeof C=="function"?a[o+1]=C:(a.splice(o,3),o-=3),g_(a)}}}function __(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Oh(e){this._internalRoot=e}Dc.prototype.render=Oh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Ei();l_(a,o,e,n,null,null)},Dc.prototype.unmount=Oh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;l_(e.current,2,null,e,null,null),uc(),n[wt]=null}};function Dc(e){this._internalRoot=e}Dc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Wa();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ms.length&&n!==0&&n<ms[a].priority;a++);ms.splice(a,0,e),a===0&&p_(e)}};var v_=t.version;if(v_!=="19.2.7")throw Error(s(527,v_,"19.2.7"));z.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var Cy={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nc.isDisabled&&Nc.supportsFiber)try{ut=Nc.inject(Cy),ht=Nc}catch{}}return el.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=T0,f=A0,_=R0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=r_(e,1,!1,null,null,a,o,null,u,f,_,__),e[wt]=n.current,mh(e),new Oh(n)},el.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",f=T0,_=A0,C=R0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=r_(e,1,!0,n,a??null,o,u,F,f,_,C,__),n.context=o_(null),a=n.current,o=Ei(),o=Gi(o),u=ts(o),u.callback=null,es(a,u,o),a=o,n.current.lanes=a,ce(n,a),aa(n),e[wt]=n.current,mh(e),new Dc(n)},el.version="19.2.7",el}var C_;function By(){if(C_)return Ih.exports;C_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Ih.exports=zy(),Ih.exports}var Fy=By(),En=gp();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _p="184",Gy=0,w_=1,Hy=2,cu=1,Vy=2,ml=3,Ts=0,ri=1,pi=2,Ga=0,ao=1,Zi=2,D_=3,N_=4,ky=5,Ks=100,Xy=101,Wy=102,qy=103,Yy=104,jy=200,Zy=201,Ky=202,Qy=203,Md=204,Ed=205,Jy=206,$y=207,tM=208,eM=209,nM=210,iM=211,aM=212,sM=213,rM=214,bd=0,Td=1,Ad=2,ro=3,Rd=4,Cd=5,wd=6,Dd=7,vp=0,oM=1,lM=2,ha=0,Yv=1,jv=2,Zv=3,xp=4,Kv=5,Qv=6,Jv=7,$v=300,tr=301,oo=302,Hh=303,Vh=304,Au=306,mu=1e3,ua=1001,Nd=1002,jn=1003,cM=1004,Uc=1005,ei=1006,kh=1007,Js=1008,Ai=1009,tx=1010,ex=1011,xl=1012,Sp=1013,pa=1014,Ji=1015,ka=1016,yp=1017,Mp=1018,Sl=1020,nx=35902,ix=35899,ax=1021,sx=1022,$i=1023,Xa=1026,$s=1027,Ep=1028,bp=1029,er=1030,Tp=1031,Ap=1033,uu=33776,fu=33777,hu=33778,du=33779,Ud=35840,Ld=35841,Od=35842,Pd=35843,Id=36196,zd=37492,Bd=37496,Fd=37488,Gd=37489,gu=37490,Hd=37491,Vd=37808,kd=37809,Xd=37810,Wd=37811,qd=37812,Yd=37813,jd=37814,Zd=37815,Kd=37816,Qd=37817,Jd=37818,$d=37819,tp=37820,ep=37821,np=36492,ip=36494,ap=36495,sp=36283,rp=36284,_u=36285,op=36286,uM=3200,lp=0,fM=1,Es="",Ii="srgb",vu="srgb-linear",xu="linear",tn="srgb",zr=7680,U_=519,hM=512,dM=513,pM=514,Rp=515,mM=516,gM=517,Cp=518,_M=519,cp=35044,L_="300 es",fa=2e3,yl=2001;function vM(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Su(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function xM(){const r=Su("canvas");return r.style.display="block",r}const O_={};function yu(...r){const t="THREE."+r.shift();console.log(t,...r)}function rx(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function oe(...r){r=rx(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...r)}}function Le(...r){r=rx(r);const t="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...r)}}function up(...r){const t=r.join(" ");t in O_||(O_[t]=!0,oe(...r))}function SM(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const yM={[bd]:Td,[Ad]:wd,[Rd]:Dd,[ro]:Cd,[Td]:bd,[wd]:Ad,[Dd]:Rd,[Cd]:ro};class nr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const $n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let P_=1234567;const _l=Math.PI/180,Ml=180/Math.PI;function Ha(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return($n[r&255]+$n[r>>8&255]+$n[r>>16&255]+$n[r>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[i&63|128]+$n[i>>8&255]+"-"+$n[i>>16&255]+$n[i>>24&255]+$n[s&255]+$n[s>>8&255]+$n[s>>16&255]+$n[s>>24&255]).toLowerCase()}function be(r,t,i){return Math.max(t,Math.min(i,r))}function wp(r,t){return(r%t+t)%t}function MM(r,t,i,s,l){return s+(r-t)*(l-s)/(i-t)}function EM(r,t,i){return r!==t?(i-r)/(t-r):0}function vl(r,t,i){return(1-i)*r+i*t}function bM(r,t,i,s){return vl(r,t,1-Math.exp(-i*s))}function TM(r,t=1){return t-Math.abs(wp(r,t*2)-t)}function AM(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*(3-2*r))}function RM(r,t,i){return r<=t?0:r>=i?1:(r=(r-t)/(i-t),r*r*r*(r*(r*6-15)+10))}function CM(r,t){return r+Math.floor(Math.random()*(t-r+1))}function wM(r,t){return r+Math.random()*(t-r)}function DM(r){return r*(.5-Math.random())}function NM(r){r!==void 0&&(P_=r);let t=P_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function UM(r){return r*_l}function LM(r){return r*Ml}function OM(r){return(r&r-1)===0&&r!==0}function PM(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function IM(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function zM(r,t,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),m=h(i/2),p=c((t+s)/2),v=h((t+s)/2),S=c((t-s)/2),g=h((t-s)/2),M=c((s-t)/2),b=h((s-t)/2);switch(l){case"XYX":r.set(d*v,m*S,m*g,d*p);break;case"YZY":r.set(m*g,d*v,m*S,d*p);break;case"ZXZ":r.set(m*S,m*g,d*v,d*p);break;case"XZX":r.set(d*v,m*b,m*M,d*p);break;case"YXY":r.set(m*M,d*v,m*b,d*p);break;case"ZYZ":r.set(m*b,m*M,d*v,d*p);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Qi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function en(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const on={DEG2RAD:_l,RAD2DEG:Ml,generateUUID:Ha,clamp:be,euclideanModulo:wp,mapLinear:MM,inverseLerp:EM,lerp:vl,damp:bM,pingpong:TM,smoothstep:AM,smootherstep:RM,randInt:CM,randFloat:wM,randFloatSpread:DM,seededRandom:NM,degToRad:UM,radToDeg:LM,isPowerOfTwo:OM,ceilPowerOfTwo:PM,floorPowerOfTwo:IM,setQuaternionFromProperEuler:zM,normalize:en,denormalize:Qi},Ip=class Ip{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ip.prototype.isVector2=!0;let xe=Ip;class uo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],v=s[l+2],S=s[l+3],g=c[h+0],M=c[h+1],b=c[h+2],R=c[h+3];if(S!==R||m!==g||p!==M||v!==b){let y=m*g+p*M+v*b+S*R;y<0&&(g=-g,M=-M,b=-b,R=-R,y=-y);let x=1-d;if(y<.9995){const w=Math.acos(y),N=Math.sin(w);x=Math.sin(x*w)/N,d=Math.sin(d*w)/N,m=m*x+g*d,p=p*x+M*d,v=v*x+b*d,S=S*x+R*d}else{m=m*x+g*d,p=p*x+M*d,v=v*x+b*d,S=S*x+R*d;const w=1/Math.sqrt(m*m+p*p+v*v+S*S);m*=w,p*=w,v*=w,S*=w}}t[i]=m,t[i+1]=p,t[i+2]=v,t[i+3]=S}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],v=s[l+3],S=c[h],g=c[h+1],M=c[h+2],b=c[h+3];return t[i]=d*b+v*S+m*M-p*g,t[i+1]=m*b+v*g+p*S-d*M,t[i+2]=p*b+v*M+d*g-m*S,t[i+3]=v*b-d*S-m*g-p*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,m=Math.sin,p=d(s/2),v=d(l/2),S=d(c/2),g=m(s/2),M=m(l/2),b=m(c/2);switch(h){case"XYZ":this._x=g*v*S+p*M*b,this._y=p*M*S-g*v*b,this._z=p*v*b+g*M*S,this._w=p*v*S-g*M*b;break;case"YXZ":this._x=g*v*S+p*M*b,this._y=p*M*S-g*v*b,this._z=p*v*b-g*M*S,this._w=p*v*S+g*M*b;break;case"ZXY":this._x=g*v*S-p*M*b,this._y=p*M*S+g*v*b,this._z=p*v*b+g*M*S,this._w=p*v*S-g*M*b;break;case"ZYX":this._x=g*v*S-p*M*b,this._y=p*M*S+g*v*b,this._z=p*v*b-g*M*S,this._w=p*v*S+g*M*b;break;case"YZX":this._x=g*v*S+p*M*b,this._y=p*M*S+g*v*b,this._z=p*v*b-g*M*S,this._w=p*v*S-g*M*b;break;case"XZY":this._x=g*v*S-p*M*b,this._y=p*M*S-g*v*b,this._z=p*v*b+g*M*S,this._w=p*v*S+g*M*b;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],v=i[6],S=i[10],g=s+d+S;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(v-m)*M,this._y=(c-p)*M,this._z=(h-l)*M}else if(s>d&&s>S){const M=2*Math.sqrt(1+s-d-S);this._w=(v-m)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(c+p)/M}else if(d>S){const M=2*Math.sqrt(1+d-s-S);this._w=(c-p)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+S-s-d);this._w=(h-l)/M,this._x=(c+p)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-c*m,this._y=l*v+h*m+c*d-s*p,this._z=c*v+h*p+s*m-l*d,this._w=h*v-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let m=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);m=Math.sin(m*p)/v,i=Math.sin(i*p)/v,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zp=class zp{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(I_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(I_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,m=t.w,p=2*(h*l-d*s),v=2*(d*i-c*l),S=2*(c*s-h*i);return this.x=i+m*p+h*S-d*v,this.y=s+m*v+d*p-c*S,this.z=l+m*S+c*v-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this.z=be(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this.z=be(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zp.prototype.isVector3=!0;let W=zp;const Xh=new W,I_=new uo,Bp=class Bp{constructor(t,i,s,l,c,h,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,m,p)}set(t,i,s,l,c,h,d,m,p){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],v=s[4],S=s[7],g=s[2],M=s[5],b=s[8],R=l[0],y=l[3],x=l[6],w=l[1],N=l[4],U=l[7],V=l[2],P=l[5],B=l[8];return c[0]=h*R+d*w+m*V,c[3]=h*y+d*N+m*P,c[6]=h*x+d*U+m*B,c[1]=p*R+v*w+S*V,c[4]=p*y+v*N+S*P,c[7]=p*x+v*U+S*B,c[2]=g*R+M*w+b*V,c[5]=g*y+M*N+b*P,c[8]=g*x+M*U+b*B,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8];return i*h*v-i*d*p-s*c*v+s*d*m+l*c*p-l*h*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8],S=v*h-d*p,g=d*m-v*c,M=p*c-h*m,b=i*S+s*g+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=S*R,t[1]=(l*p-v*s)*R,t[2]=(d*s-l*h)*R,t[3]=g*R,t[4]=(v*i-l*m)*R,t[5]=(l*c-d*i)*R,t[6]=M*R,t[7]=(s*m-p*i)*R,t[8]=(h*i-s*c)*R,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+t,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(Wh.makeScale(t,i)),this}rotate(t){return this.premultiply(Wh.makeRotation(-t)),this}translate(t,i){return this.premultiply(Wh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bp.prototype.isMatrix3=!0;let pe=Bp;const Wh=new pe,z_=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B_=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function BM(){const r={enabled:!0,workingColorSpace:vu,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===tn&&(l.r=Va(l.r),l.g=Va(l.g),l.b=Va(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===tn&&(l.r=so(l.r),l.g=so(l.g),l.b=so(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Es?xu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return up("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return up("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[vu]:{primaries:t,whitePoint:s,transfer:xu,toXYZ:z_,fromXYZ:B_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ii},outputColorSpaceConfig:{drawingBufferColorSpace:Ii}},[Ii]:{primaries:t,whitePoint:s,transfer:tn,toXYZ:z_,fromXYZ:B_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ii}}}),r}const Oe=BM();function Va(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function so(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Br;class FM{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Br===void 0&&(Br=Su("canvas")),Br.width=t.width,Br.height=t.height;const l=Br.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Br}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Su("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Va(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Va(i[s]/255)*255):i[s]=Va(i[s]);return{data:i,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let GM=0;class Dp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Ha(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(qh(l[h].image)):c.push(qh(l[h]))}else c=qh(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function qh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?FM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let HM=0;const Yh=new W;class ni extends nr{constructor(t=ni.DEFAULT_IMAGE,i=ni.DEFAULT_MAPPING,s=ua,l=ua,c=ei,h=Js,d=$i,m=Ai,p=ni.DEFAULT_ANISOTROPY,v=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Ha(),this.name="",this.source=new Dp(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$v)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mu:t.x=t.x-Math.floor(t.x);break;case ua:t.x=t.x<0?0:1;break;case Nd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mu:t.y=t.y-Math.floor(t.y);break;case ua:t.y=t.y<0?0:1;break;case Nd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=$v;ni.DEFAULT_ANISOTROPY=1;const Fp=class Fp{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const m=t.elements,p=m[0],v=m[4],S=m[8],g=m[1],M=m[5],b=m[9],R=m[2],y=m[6],x=m[10];if(Math.abs(v-g)<.01&&Math.abs(S-R)<.01&&Math.abs(b-y)<.01){if(Math.abs(v+g)<.1&&Math.abs(S+R)<.1&&Math.abs(b+y)<.1&&Math.abs(p+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,U=(M+1)/2,V=(x+1)/2,P=(v+g)/4,B=(S+R)/4,T=(b+y)/4;return N>U&&N>V?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=P/s,c=B/s):U>V?U<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),s=P/l,c=T/l):V<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),s=B/c,l=T/c),this.set(s,l,c,i),this}let w=Math.sqrt((y-b)*(y-b)+(S-R)*(S-R)+(g-v)*(g-v));return Math.abs(w)<.001&&(w=1),this.x=(y-b)/w,this.y=(S-R)/w,this.z=(g-v)/w,this.w=Math.acos((p+M+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this.z=be(this.z,t.z,i.z),this.w=be(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this.z=be(this.z,t,i),this.w=be(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fp.prototype.isVector4=!0;let bn=Fp;class VM extends nr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new bn(0,0,t,i),this.scissorTest=!1,this.viewport=new bn(0,0,t,i),this.textures=[];const l={width:t,height:i,depth:s.depth},c=new ni(l),h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(t={}){const i={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Dp(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class da extends VM{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class ox extends ni{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=jn,this.minFilter=jn,this.wrapR=ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kM extends ni{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=jn,this.minFilter=jn,this.wrapR=ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Tu=class Tu{constructor(t,i,s,l,c,h,d,m,p,v,S,g,M,b,R,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,m,p,v,S,g,M,b,R,y)}set(t,i,s,l,c,h,d,m,p,v,S,g,M,b,R,y){const x=this.elements;return x[0]=t,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=m,x[2]=p,x[6]=v,x[10]=S,x[14]=g,x[3]=M,x[7]=b,x[11]=R,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tu().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinant()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Fr.setFromMatrixColumn(t,0).length(),c=1/Fr.setFromMatrixColumn(t,1).length(),h=1/Fr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),S=Math.sin(c);if(t.order==="XYZ"){const g=h*v,M=h*S,b=d*v,R=d*S;i[0]=m*v,i[4]=-m*S,i[8]=p,i[1]=M+b*p,i[5]=g-R*p,i[9]=-d*m,i[2]=R-g*p,i[6]=b+M*p,i[10]=h*m}else if(t.order==="YXZ"){const g=m*v,M=m*S,b=p*v,R=p*S;i[0]=g+R*d,i[4]=b*d-M,i[8]=h*p,i[1]=h*S,i[5]=h*v,i[9]=-d,i[2]=M*d-b,i[6]=R+g*d,i[10]=h*m}else if(t.order==="ZXY"){const g=m*v,M=m*S,b=p*v,R=p*S;i[0]=g-R*d,i[4]=-h*S,i[8]=b+M*d,i[1]=M+b*d,i[5]=h*v,i[9]=R-g*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(t.order==="ZYX"){const g=h*v,M=h*S,b=d*v,R=d*S;i[0]=m*v,i[4]=b*p-M,i[8]=g*p+R,i[1]=m*S,i[5]=R*p+g,i[9]=M*p-b,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(t.order==="YZX"){const g=h*m,M=h*p,b=d*m,R=d*p;i[0]=m*v,i[4]=R-g*S,i[8]=b*S+M,i[1]=S,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=M*S+b,i[10]=g-R*S}else if(t.order==="XZY"){const g=h*m,M=h*p,b=d*m,R=d*p;i[0]=m*v,i[4]=-S,i[8]=p*v,i[1]=g*S+R,i[5]=h*v,i[9]=M*S-b,i[2]=b*S-M,i[6]=d*v,i[10]=R*S+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(XM,t,WM)}lookAt(t,i,s){const l=this.elements;return bi.subVectors(t,i),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),_s.crossVectors(s,bi),_s.lengthSq()===0&&(Math.abs(s.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),_s.crossVectors(s,bi)),_s.normalize(),Lc.crossVectors(bi,_s),l[0]=_s.x,l[4]=Lc.x,l[8]=bi.x,l[1]=_s.y,l[5]=Lc.y,l[9]=bi.y,l[2]=_s.z,l[6]=Lc.z,l[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],v=s[1],S=s[5],g=s[9],M=s[13],b=s[2],R=s[6],y=s[10],x=s[14],w=s[3],N=s[7],U=s[11],V=s[15],P=l[0],B=l[4],T=l[8],I=l[12],K=l[1],G=l[5],$=l[9],ft=l[13],gt=l[2],Y=l[6],L=l[10],z=l[14],nt=l[3],vt=l[7],Tt=l[11],O=l[15];return c[0]=h*P+d*K+m*gt+p*nt,c[4]=h*B+d*G+m*Y+p*vt,c[8]=h*T+d*$+m*L+p*Tt,c[12]=h*I+d*ft+m*z+p*O,c[1]=v*P+S*K+g*gt+M*nt,c[5]=v*B+S*G+g*Y+M*vt,c[9]=v*T+S*$+g*L+M*Tt,c[13]=v*I+S*ft+g*z+M*O,c[2]=b*P+R*K+y*gt+x*nt,c[6]=b*B+R*G+y*Y+x*vt,c[10]=b*T+R*$+y*L+x*Tt,c[14]=b*I+R*ft+y*z+x*O,c[3]=w*P+N*K+U*gt+V*nt,c[7]=w*B+N*G+U*Y+V*vt,c[11]=w*T+N*$+U*L+V*Tt,c[15]=w*I+N*ft+U*z+V*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],m=t[9],p=t[13],v=t[2],S=t[6],g=t[10],M=t[14],b=t[3],R=t[7],y=t[11],x=t[15],w=m*M-p*g,N=d*M-p*S,U=d*g-m*S,V=h*M-p*v,P=h*g-m*v,B=h*S-d*v;return i*(R*w-y*N+x*U)-s*(b*w-y*V+x*P)+l*(b*N-R*V+x*B)-c*(b*U-R*P+y*B)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8],S=t[9],g=t[10],M=t[11],b=t[12],R=t[13],y=t[14],x=t[15],w=i*d-s*h,N=i*m-l*h,U=i*p-c*h,V=s*m-l*d,P=s*p-c*d,B=l*p-c*m,T=v*R-S*b,I=v*y-g*b,K=v*x-M*b,G=S*y-g*R,$=S*x-M*R,ft=g*x-M*y,gt=w*ft-N*$+U*G+V*K-P*I+B*T;if(gt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/gt;return t[0]=(d*ft-m*$+p*G)*Y,t[1]=(l*$-s*ft-c*G)*Y,t[2]=(R*B-y*P+x*V)*Y,t[3]=(g*P-S*B-M*V)*Y,t[4]=(m*K-h*ft-p*I)*Y,t[5]=(i*ft-l*K+c*I)*Y,t[6]=(y*U-b*B-x*N)*Y,t[7]=(v*B-g*U+M*N)*Y,t[8]=(h*$-d*K+p*T)*Y,t[9]=(s*K-i*$-c*T)*Y,t[10]=(b*P-R*U+x*w)*Y,t[11]=(S*U-v*P-M*w)*Y,t[12]=(d*I-h*G-m*T)*Y,t[13]=(i*G-s*I+l*T)*Y,t[14]=(R*N-b*V-y*w)*Y,t[15]=(v*V-S*N+g*w)*Y,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,m=t.z,p=c*h,v=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,v*d+s,v*m-l*h,0,p*m-l*d,v*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,v=h+h,S=d+d,g=c*p,M=c*v,b=c*S,R=h*v,y=h*S,x=d*S,w=m*p,N=m*v,U=m*S,V=s.x,P=s.y,B=s.z;return l[0]=(1-(R+x))*V,l[1]=(M+U)*V,l[2]=(b-N)*V,l[3]=0,l[4]=(M-U)*P,l[5]=(1-(g+x))*P,l[6]=(y+w)*P,l[7]=0,l[8]=(b+N)*B,l[9]=(y-w)*B,l[10]=(1-(g+R))*B,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinant();if(c===0)return s.set(1,1,1),i.identity(),this;let h=Fr.set(l[0],l[1],l[2]).length();const d=Fr.set(l[4],l[5],l[6]).length(),m=Fr.set(l[8],l[9],l[10]).length();c<0&&(h=-h),qi.copy(this);const p=1/h,v=1/d,S=1/m;return qi.elements[0]*=p,qi.elements[1]*=p,qi.elements[2]*=p,qi.elements[4]*=v,qi.elements[5]*=v,qi.elements[6]*=v,qi.elements[8]*=S,qi.elements[9]*=S,qi.elements[10]*=S,i.setFromRotationMatrix(qi),s.x=h,s.y=d,s.z=m,this}makePerspective(t,i,s,l,c,h,d=fa,m=!1){const p=this.elements,v=2*c/(i-t),S=2*c/(s-l),g=(i+t)/(i-t),M=(s+l)/(s-l);let b,R;if(m)b=c/(h-c),R=h*c/(h-c);else if(d===fa)b=-(h+c)/(h-c),R=-2*h*c/(h-c);else if(d===yl)b=-h/(h-c),R=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=S,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=fa,m=!1){const p=this.elements,v=2/(i-t),S=2/(s-l),g=-(i+t)/(i-t),M=-(s+l)/(s-l);let b,R;if(m)b=1/(h-c),R=h/(h-c);else if(d===fa)b=-2/(h-c),R=-(h+c)/(h-c);else if(d===yl)b=-1/(h-c),R=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=S,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=b,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Tu.prototype.isMatrix4=!0;let nn=Tu;const Fr=new W,qi=new nn,XM=new W(0,0,0),WM=new W(1,1,1),_s=new W,Lc=new W,bi=new W,F_=new nn,G_=new uo;class As{constructor(t=0,i=0,s=0,l=As.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],v=l[9],S=l[2],g=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-be(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(be(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-be(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return F_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(F_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return G_.setFromEuler(this),this.setFromQuaternion(G_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}As.DEFAULT_ORDER="XYZ";class Np{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qM=0;const H_=new W,Gr=new uo,Oa=new nn,Oc=new W,nl=new W,YM=new W,jM=new uo,V_=new W(1,0,0),k_=new W(0,1,0),X_=new W(0,0,1),W_={type:"added"},ZM={type:"removed"},Hr={type:"childadded",child:null},jh={type:"childremoved",child:null};class Un extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();const t=new W,i=new As,s=new uo,l=new W(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new pe}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Np,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Gr.setFromAxisAngle(t,i),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(t,i){return Gr.setFromAxisAngle(t,i),this.quaternion.premultiply(Gr),this}rotateX(t){return this.rotateOnAxis(V_,t)}rotateY(t){return this.rotateOnAxis(k_,t)}rotateZ(t){return this.rotateOnAxis(X_,t)}translateOnAxis(t,i){return H_.copy(t).applyQuaternion(this.quaternion),this.position.add(H_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(V_,t)}translateY(t){return this.translateOnAxis(k_,t)}translateZ(t){return this.translateOnAxis(X_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Oc.copy(t):Oc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(nl,Oc,this.up):Oa.lookAt(Oc,nl,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),Gr.setFromRotationMatrix(Oa),this.quaternion.premultiply(Gr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(W_),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ZM),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oa.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(W_),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,t,YM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,jM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const S=m[p];c(t.shapes,S)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(t.materials,this.material[m]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(t.animations,m))}}if(i){const d=h(t.geometries),m=h(t.materials),p=h(t.textures),v=h(t.images),S=h(t.shapes),g=h(t.skeletons),M=h(t.animations),b=h(t.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),S.length>0&&(s.shapes=S),g.length>0&&(s.skeletons=g),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Un.DEFAULT_UP=new W(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ki extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const KM={type:"move"};class Zh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const R of t.hand.values()){const y=i.getJointPose(R,s),x=this._getHandJoint(p,R);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const v=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],g=v.position.distanceTo(S.position),M=.02,b=.005;p.inputState.pinching&&g>M+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&g<=M-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(KM)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Ki;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function Kh(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class Ce{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Oe.workingColorSpace){return this.r=t,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Oe.workingColorSpace){if(t=wp(t,1),i=be(i,0,1),s=be(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Kh(h,c,t+1/3),this.g=Kh(h,c,t),this.b=Kh(h,c,t-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(t,i=Ii){function s(c){c!==void 0&&parseFloat(c)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:oe("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ii){const s=lx[t.toLowerCase()];return s!==void 0?this.setHex(s,i):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Va(t.r),this.g=Va(t.g),this.b=Va(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ii){return Oe.workingToColorSpace(ti.copy(this),t),Math.round(be(ti.r*255,0,255))*65536+Math.round(be(ti.g*255,0,255))*256+Math.round(be(ti.b*255,0,255))}getHexString(t=Ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Oe.workingColorSpace){Oe.workingToColorSpace(ti.copy(this),i);const s=ti.r,l=ti.g,c=ti.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const v=(d+h)/2;if(d===h)m=0,p=0;else{const S=h-d;switch(p=v<=.5?S/(h+d):S/(2-h-d),h){case s:m=(l-c)/S+(l<c?6:0);break;case l:m=(c-s)/S+2;break;case c:m=(s-l)/S+4;break}m/=6}return t.h=m,t.s=p,t.l=v,t}getRGB(t,i=Oe.workingColorSpace){return Oe.workingToColorSpace(ti.copy(this),i),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=Ii){Oe.workingToColorSpace(ti.copy(this),t);const i=ti.r,s=ti.g,l=ti.b;return t!==Ii?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+i,vs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(vs),t.getHSL(Pc);const s=vl(vs.h,Pc.h,i),l=vl(vs.s,Pc.s,i),c=vl(vs.l,Pc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new Ce;Ce.NAMES=lx;class Up{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(t),this.density=i}clone(){return new Up(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class QM extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Yi=new W,Pa=new W,Qh=new W,Ia=new W,Vr=new W,kr=new W,q_=new W,Jh=new W,$h=new W,td=new W,ed=new bn,nd=new bn,id=new bn;class Bi{constructor(t=new W,i=new W,s=new W){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Yi.subVectors(t,i),l.cross(Yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Yi.subVectors(l,i),Pa.subVectors(s,i),Qh.subVectors(t,i);const h=Yi.dot(Yi),d=Yi.dot(Pa),m=Yi.dot(Qh),p=Pa.dot(Pa),v=Pa.dot(Qh),S=h*p-d*d;if(S===0)return c.set(0,0,0),null;const g=1/S,M=(p*m-d*v)*g,b=(h*v-d*m)*g;return c.set(1-M-b,b,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ia)===null?!1:Ia.x>=0&&Ia.y>=0&&Ia.x+Ia.y<=1}static getInterpolation(t,i,s,l,c,h,d,m){return this.getBarycoord(t,i,s,l,Ia)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ia.x),m.addScaledVector(h,Ia.y),m.addScaledVector(d,Ia.z),m)}static getInterpolatedAttribute(t,i,s,l,c,h){return ed.setScalar(0),nd.setScalar(0),id.setScalar(0),ed.fromBufferAttribute(t,i),nd.fromBufferAttribute(t,s),id.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(ed,c.x),h.addScaledVector(nd,c.y),h.addScaledVector(id,c.z),h}static isFrontFacing(t,i,s,l){return Yi.subVectors(s,i),Pa.subVectors(t,i),Yi.cross(Pa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Yi.cross(Pa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Bi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Bi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;Vr.subVectors(l,s),kr.subVectors(c,s),Jh.subVectors(t,s);const m=Vr.dot(Jh),p=kr.dot(Jh);if(m<=0&&p<=0)return i.copy(s);$h.subVectors(t,l);const v=Vr.dot($h),S=kr.dot($h);if(v>=0&&S<=v)return i.copy(l);const g=m*S-v*p;if(g<=0&&m>=0&&v<=0)return h=m/(m-v),i.copy(s).addScaledVector(Vr,h);td.subVectors(t,c);const M=Vr.dot(td),b=kr.dot(td);if(b>=0&&M<=b)return i.copy(c);const R=M*p-m*b;if(R<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(kr,d);const y=v*b-M*S;if(y<=0&&S-v>=0&&M-b>=0)return q_.subVectors(c,l),d=(S-v)/(S-v+(M-b)),i.copy(l).addScaledVector(q_,d);const x=1/(y+R+g);return h=R*x,d=g*x,i.copy(s).addScaledVector(Vr,h).addScaledVector(kr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ir{constructor(t=new W(1/0,1/0,1/0),i=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ji.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ji.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ji.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,ji):ji.fromBufferAttribute(c,h),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ic.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ic.copy(s.boundingBox)),Ic.applyMatrix4(t.matrixWorld),this.union(Ic)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(il),zc.subVectors(this.max,il),Xr.subVectors(t.a,il),Wr.subVectors(t.b,il),qr.subVectors(t.c,il),xs.subVectors(Wr,Xr),Ss.subVectors(qr,Wr),Ws.subVectors(Xr,qr);let i=[0,-xs.z,xs.y,0,-Ss.z,Ss.y,0,-Ws.z,Ws.y,xs.z,0,-xs.x,Ss.z,0,-Ss.x,Ws.z,0,-Ws.x,-xs.y,xs.x,0,-Ss.y,Ss.x,0,-Ws.y,Ws.x,0];return!ad(i,Xr,Wr,qr,zc)||(i=[1,0,0,0,1,0,0,0,1],!ad(i,Xr,Wr,qr,zc))?!1:(Bc.crossVectors(xs,Ss),i=[Bc.x,Bc.y,Bc.z],ad(i,Xr,Wr,qr,zc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(za[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),za[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),za[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),za[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),za[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),za[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),za[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),za[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(za),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const za=[new W,new W,new W,new W,new W,new W,new W,new W],ji=new W,Ic=new ir,Xr=new W,Wr=new W,qr=new W,xs=new W,Ss=new W,Ws=new W,il=new W,zc=new W,Bc=new W,qs=new W;function ad(r,t,i,s,l){for(let c=0,h=r.length-3;c<=h;c+=3){qs.fromArray(r,c);const d=l.x*Math.abs(qs.x)+l.y*Math.abs(qs.y)+l.z*Math.abs(qs.z),m=t.dot(qs),p=i.dot(qs),v=s.dot(qs);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const Nn=new W,Fc=new xe;let JM=0;class Yn extends nr{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JM++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=cp,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Fc.fromBufferAttribute(this,i),Fc.applyMatrix3(t),this.setXY(i,Fc.x,Fc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix3(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Qi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=en(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Qi(i,this.array)),i}setX(t,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Qi(i,this.array)),i}setY(t,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Qi(i,this.array)),i}setZ(t,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Qi(i,this.array)),i}setW(t,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=en(i,this.array),s=en(s,this.array),l=en(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=en(i,this.array),s=en(s,this.array),l=en(l,this.array),c=en(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cp&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class cx extends Yn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class ux extends Yn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class xn extends Yn{constructor(t,i,s){super(new Float32Array(t),i,s)}}const $M=new ir,al=new W,sd=new W;class ar{constructor(t=new W,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):$M.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;al.subVectors(t,this.center);const i=al.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(al,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(al.copy(t.center).add(sd)),this.expandByPoint(al.copy(t.center).sub(sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let t1=0;const Pi=new nn,rd=new Un,Yr=new W,Ti=new ir,sl=new ir,Vn=new W;class pn extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vM(t)?ux:cx)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new pe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,i,s){return Pi.makeTranslation(t,i,s),this.applyMatrix4(Pi),this}scale(t,i,s){return Pi.makeScale(t,i,s),this.applyMatrix4(Pi),this}lookAt(t){return rd.lookAt(t),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new xn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Ti.setFromBufferAttribute(c),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const s=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];sl.setFromBufferAttribute(d),this.morphTargetsRelative?(Vn.addVectors(Ti.min,sl.min),Ti.expandByPoint(Vn),Vn.addVectors(Ti.max,sl.max),Ti.expandByPoint(Vn)):(Ti.expandByPoint(sl.min),Ti.expandByPoint(sl.max))}Ti.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Vn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Vn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Vn.fromBufferAttribute(d,p),m&&(Yr.fromBufferAttribute(t,p),Vn.add(Yr)),l=Math.max(l,s.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let T=0;T<s.count;T++)d[T]=new W,m[T]=new W;const p=new W,v=new W,S=new W,g=new xe,M=new xe,b=new xe,R=new W,y=new W;function x(T,I,K){p.fromBufferAttribute(s,T),v.fromBufferAttribute(s,I),S.fromBufferAttribute(s,K),g.fromBufferAttribute(c,T),M.fromBufferAttribute(c,I),b.fromBufferAttribute(c,K),v.sub(p),S.sub(p),M.sub(g),b.sub(g);const G=1/(M.x*b.y-b.x*M.y);isFinite(G)&&(R.copy(v).multiplyScalar(b.y).addScaledVector(S,-M.y).multiplyScalar(G),y.copy(S).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(G),d[T].add(R),d[I].add(R),d[K].add(R),m[T].add(y),m[I].add(y),m[K].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,I=w.length;T<I;++T){const K=w[T],G=K.start,$=K.count;for(let ft=G,gt=G+$;ft<gt;ft+=3)x(t.getX(ft+0),t.getX(ft+1),t.getX(ft+2))}const N=new W,U=new W,V=new W,P=new W;function B(T){V.fromBufferAttribute(l,T),P.copy(V);const I=d[T];N.copy(I),N.sub(V.multiplyScalar(V.dot(I))).normalize(),U.crossVectors(P,I);const G=U.dot(m[T])<0?-1:1;h.setXYZW(T,N.x,N.y,N.z,G)}for(let T=0,I=w.length;T<I;++T){const K=w[T],G=K.start,$=K.count;for(let ft=G,gt=G+$;ft<gt;ft+=3)B(t.getX(ft+0)),B(t.getX(ft+1)),B(t.getX(ft+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Yn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,M=s.count;g<M;g++)s.setXYZ(g,0,0,0);const l=new W,c=new W,h=new W,d=new W,m=new W,p=new W,v=new W,S=new W;if(t)for(let g=0,M=t.count;g<M;g+=3){const b=t.getX(g+0),R=t.getX(g+1),y=t.getX(g+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),v.subVectors(h,c),S.subVectors(l,c),v.cross(S),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,R),p.fromBufferAttribute(s,y),d.add(v),m.add(v),p.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(R,m.x,m.y,m.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let g=0,M=i.count;g<M;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),h.fromBufferAttribute(i,g+2),v.subVectors(h,c),S.subVectors(l,c),v.cross(S),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Vn.fromBufferAttribute(t,i),Vn.normalize(),t.setXYZ(i,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(d,m){const p=d.array,v=d.itemSize,S=d.normalized,g=new p.constructor(m.length*v);let M=0,b=0;for(let R=0,y=m.length;R<y;R++){d.isInterleavedBufferAttribute?M=m[R]*d.data.stride+d.offset:M=m[R]*v;for(let x=0;x<v;x++)g[b++]=p[M++]}return new Yn(g,v,S)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pn,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let v=0,S=p.length;v<S;v++){const g=p[v],M=t(g,s);m.push(M)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let S=0,g=p.length;S<g;S++){const M=p[S];v.push(M.toJSON(t.data))}v.length>0&&(l[m]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=t.morphAttributes;for(const p in c){const v=[],S=c[p];for(let g=0,M=S.length;g<M;g++)v.push(S[g].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,v=h.length;p<v;p++){const S=h[p];this.addGroup(S.start,S.count,S.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class e1{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=cp,this.updateRanges=[],this.version=0,this.uuid=Ha()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ha()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ha()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ai=new W;class Mu{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)ai.fromBufferAttribute(this,i),ai.applyMatrix4(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)ai.fromBufferAttribute(this,i),ai.applyNormalMatrix(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)ai.fromBufferAttribute(this,i),ai.transformDirection(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=Qi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=en(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=en(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=en(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=en(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=en(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Qi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Qi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Qi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Qi(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=en(i,this.array),s=en(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=en(i,this.array),s=en(s,this.array),l=en(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=en(i,this.array),s=en(s,this.array),l=en(l,this.array),c=en(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){yu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new Yn(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Mu(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let n1=0;class Rs extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Ha(),this.name="",this.type="Material",this.blending=ao,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=Ed,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=U_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){oe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(s.blending=this.blending),this.side!==Ts&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Md&&(s.blendSrc=this.blendSrc),this.blendDst!==Ed&&(s.blendDst=this.blendDst),this.blendEquation!==Ks&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==U_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fx extends Rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let jr;const rl=new W,Zr=new W,Kr=new W,Qr=new xe,ol=new xe,hx=new nn,Gc=new W,ll=new W,Hc=new W,Y_=new xe,od=new xe,j_=new xe;class i1 extends Un{constructor(t=new fx){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new pn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new e1(i,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new Mu(s,3,0,!1)),jr.setAttribute("uv",new Mu(s,2,3,!1))}this.geometry=jr,this.material=t,this.center=new xe(.5,.5),this.count=1}raycast(t,i){t.camera===null&&Le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),hx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Kr.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const h=this.center;Vc(Gc.set(-.5,-.5,0),Kr,h,Zr,l,c),Vc(ll.set(.5,-.5,0),Kr,h,Zr,l,c),Vc(Hc.set(.5,.5,0),Kr,h,Zr,l,c),Y_.set(0,0),od.set(1,0),j_.set(1,1);let d=t.ray.intersectTriangle(Gc,ll,Hc,!1,rl);if(d===null&&(Vc(ll.set(-.5,.5,0),Kr,h,Zr,l,c),od.set(0,1),d=t.ray.intersectTriangle(Gc,Hc,ll,!1,rl),d===null))return;const m=t.ray.origin.distanceTo(rl);m<t.near||m>t.far||i.push({distance:m,point:rl.clone(),uv:Bi.getInterpolation(rl,Gc,ll,Hc,Y_,od,j_,new xe),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vc(r,t,i,s,l,c){Qr.subVectors(r,i).addScalar(.5).multiply(s),l!==void 0?(ol.x=c*Qr.x-l*Qr.y,ol.y=l*Qr.x+c*Qr.y):ol.copy(Qr),r.copy(t),r.x+=ol.x,r.y+=ol.y,r.applyMatrix4(hx)}const Ba=new W,ld=new W,kc=new W,ys=new W,cd=new W,Xc=new W,ud=new W;class Ru{constructor(t=new W,i=new W(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ba)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ba.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ba.copy(this.origin).addScaledVector(this.direction,i),Ba.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){ld.copy(t).add(i).multiplyScalar(.5),kc.copy(i).sub(t).normalize(),ys.copy(this.origin).sub(ld);const c=t.distanceTo(i)*.5,h=-this.direction.dot(kc),d=ys.dot(this.direction),m=-ys.dot(kc),p=ys.lengthSq(),v=Math.abs(1-h*h);let S,g,M,b;if(v>0)if(S=h*m-d,g=h*d-m,b=c*v,S>=0)if(g>=-b)if(g<=b){const R=1/v;S*=R,g*=R,M=S*(S+h*g+2*d)+g*(h*S+g+2*m)+p}else g=c,S=Math.max(0,-(h*g+d)),M=-S*S+g*(g+2*m)+p;else g=-c,S=Math.max(0,-(h*g+d)),M=-S*S+g*(g+2*m)+p;else g<=-b?(S=Math.max(0,-(-h*c+d)),g=S>0?-c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+p):g<=b?(S=0,g=Math.min(Math.max(-c,-m),c),M=g*(g+2*m)+p):(S=Math.max(0,-(h*c+d)),g=S>0?c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+p);else g=h>0?-c:c,S=Math.max(0,-(h*g+d)),M=-S*S+g*(g+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,S),l&&l.copy(ld).addScaledVector(kc,g),M}intersectSphere(t,i){Ba.subVectors(t.center,this.origin);const s=Ba.dot(this.direction),l=Ba.dot(Ba)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,m;const p=1/this.direction.x,v=1/this.direction.y,S=1/this.direction.z,g=this.origin;return p>=0?(s=(t.min.x-g.x)*p,l=(t.max.x-g.x)*p):(s=(t.max.x-g.x)*p,l=(t.min.x-g.x)*p),v>=0?(c=(t.min.y-g.y)*v,h=(t.max.y-g.y)*v):(c=(t.max.y-g.y)*v,h=(t.min.y-g.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),S>=0?(d=(t.min.z-g.z)*S,m=(t.max.z-g.z)*S):(d=(t.max.z-g.z)*S,m=(t.min.z-g.z)*S),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ba)!==null}intersectTriangle(t,i,s,l,c){cd.subVectors(i,t),Xc.subVectors(s,t),ud.crossVectors(cd,Xc);let h=this.direction.dot(ud),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ys.subVectors(this.origin,t);const m=d*this.direction.dot(Xc.crossVectors(ys,Xc));if(m<0)return null;const p=d*this.direction.dot(cd.cross(ys));if(p<0||m+p>h)return null;const v=-d*ys.dot(ud);return v<0?null:this.at(v/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oa extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Z_=new nn,Ys=new Ru,Wc=new ar,K_=new W,qc=new W,Yc=new W,jc=new W,fd=new W,Zc=new W,Q_=new W,Kc=new W;class vn extends Un{constructor(t=new pn,i=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Zc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=d[m],S=c[m];v!==0&&(fd.fromBufferAttribute(S,t),h?Zc.addScaledVector(fd,v):Zc.addScaledVector(fd.sub(i),v))}i.add(Zc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Wc.copy(s.boundingSphere),Wc.applyMatrix4(c),Ys.copy(t.ray).recast(t.near),!(Wc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Wc,K_)===null||Ys.origin.distanceToSquared(K_)>(t.far-t.near)**2))&&(Z_.copy(c).invert(),Ys.copy(t.ray).applyMatrix4(Z_),!(s.boundingBox!==null&&Ys.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Ys)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,S=c.attributes.normal,g=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,R=g.length;b<R;b++){const y=g[b],x=h[y.materialIndex],w=Math.max(y.start,M.start),N=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let U=w,V=N;U<V;U+=3){const P=d.getX(U),B=d.getX(U+1),T=d.getX(U+2);l=Qc(this,x,t,s,p,v,S,P,B,T),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let y=b,x=R;y<x;y+=3){const w=d.getX(y),N=d.getX(y+1),U=d.getX(y+2);l=Qc(this,h,t,s,p,v,S,w,N,U),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,R=g.length;b<R;b++){const y=g[b],x=h[y.materialIndex],w=Math.max(y.start,M.start),N=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let U=w,V=N;U<V;U+=3){const P=U,B=U+1,T=U+2;l=Qc(this,x,t,s,p,v,S,P,B,T),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),R=Math.min(m.count,M.start+M.count);for(let y=b,x=R;y<x;y+=3){const w=y,N=y+1,U=y+2;l=Qc(this,h,t,s,p,v,S,w,N,U),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function a1(r,t,i,s,l,c,h,d){let m;if(t.side===ri?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,t.side===Ts,d),m===null)return null;Kc.copy(d),Kc.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(Kc);return p<i.near||p>i.far?null:{distance:p,point:Kc.clone(),object:r}}function Qc(r,t,i,s,l,c,h,d,m,p){r.getVertexPosition(d,qc),r.getVertexPosition(m,Yc),r.getVertexPosition(p,jc);const v=a1(r,t,i,s,qc,Yc,jc,Q_);if(v){const S=new W;Bi.getBarycoord(Q_,qc,Yc,jc,S),l&&(v.uv=Bi.getInterpolatedAttribute(l,d,m,p,S,new xe)),c&&(v.uv1=Bi.getInterpolatedAttribute(c,d,m,p,S,new xe)),h&&(v.normal=Bi.getInterpolatedAttribute(h,d,m,p,S,new W),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const g={a:d,b:m,c:p,normal:new W,materialIndex:0};Bi.getNormal(qc,Yc,jc,g.normal),v.face=g,v.barycoord=S}return v}class dx extends ni{constructor(t=null,i=1,s=1,l,c,h,d,m,p=jn,v=jn,S,g){super(null,h,d,m,p,v,l,c,S,g),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class J_ extends Yn{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jr=new nn,$_=new nn,Jc=[],tv=new ir,s1=new nn,cl=new vn,ul=new ar;class r1 extends vn{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new J_(new Float32Array(s*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,s1)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new ir),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Jr),tv.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(tv)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Jr),ul.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(ul)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,h=t*c+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(s),t.ray.intersectsSphere(ul)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,Jr),$_.multiplyMatrices(s,Jr),cl.matrixWorld=$_,cl.raycast(t,Jc);for(let h=0,d=Jc.length;h<d;h++){const m=Jc[h];m.instanceId=c,m.object=this,i.push(m)}Jc.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new J_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new dx(new Float32Array(l*this.count),l,this.count,Ep,Ji));const c=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=l*t;return c[m]=d,c.set(s,m+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hd=new W,o1=new W,l1=new pe;class Zs{constructor(t=new W(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=hd.subVectors(s,i).cross(o1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(hd),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||l1.getNormalMatrix(t),l=this.coplanarPoint(hd).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const js=new ar,c1=new xe(.5,.5),$c=new W;class Lp{constructor(t=new Zs,i=new Zs,s=new Zs,l=new Zs,c=new Zs,h=new Zs){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=fa,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],m=c[2],p=c[3],v=c[4],S=c[5],g=c[6],M=c[7],b=c[8],R=c[9],y=c[10],x=c[11],w=c[12],N=c[13],U=c[14],V=c[15];if(l[0].setComponents(p-h,M-v,x-b,V-w).normalize(),l[1].setComponents(p+h,M+v,x+b,V+w).normalize(),l[2].setComponents(p+d,M+S,x+R,V+N).normalize(),l[3].setComponents(p-d,M-S,x-R,V-N).normalize(),s)l[4].setComponents(m,g,y,U).normalize(),l[5].setComponents(p-m,M-g,x-y,V-U).normalize();else if(l[4].setComponents(p-m,M-g,x-y,V-U).normalize(),i===fa)l[5].setComponents(p+m,M+g,x+y,V+U).normalize();else if(i===yl)l[5].setComponents(m,g,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);const i=c1.distanceTo(t.center);return js.radius=.7071067811865476+i,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if($c.x=l.normal.x>0?t.max.x:t.min.x,$c.y=l.normal.y>0?t.max.y:t.min.y,$c.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint($c)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fa extends Rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Eu=new W,bu=new W,ev=new nn,fl=new Ru,tu=new ar,dd=new W,nv=new W;class no extends Un{constructor(t=new pn,i=new Fa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Eu.fromBufferAttribute(i,l-1),bu.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Eu.distanceTo(bu);t.setAttribute("lineDistance",new xn(s,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),tu.copy(s.boundingSphere),tu.applyMatrix4(l),tu.radius+=c,t.ray.intersectsSphere(tu)===!1)return;ev.copy(l).invert(),fl.copy(t.ray).applyMatrix4(ev);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,v=s.index,g=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),b=Math.min(v.count,h.start+h.count);for(let R=M,y=b-1;R<y;R+=p){const x=v.getX(R),w=v.getX(R+1),N=eu(this,t,fl,m,x,w,R);N&&i.push(N)}if(this.isLineLoop){const R=v.getX(b-1),y=v.getX(M),x=eu(this,t,fl,m,R,y,b-1);x&&i.push(x)}}else{const M=Math.max(0,h.start),b=Math.min(g.count,h.start+h.count);for(let R=M,y=b-1;R<y;R+=p){const x=eu(this,t,fl,m,R,R+1,R);x&&i.push(x)}if(this.isLineLoop){const R=eu(this,t,fl,m,b-1,M,b-1);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function eu(r,t,i,s,l,c,h){const d=r.geometry.attributes.position;if(Eu.fromBufferAttribute(d,l),bu.fromBufferAttribute(d,c),i.distanceSqToSegment(Eu,bu,dd,nv)>s)return;dd.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(dd);if(!(p<t.near||p>t.far))return{distance:p,point:nv.clone().applyMatrix4(r.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:r}}const iv=new W,av=new W;class nu extends no{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)iv.fromBufferAttribute(i,l),av.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+iv.distanceTo(av);t.setAttribute("lineDistance",new xn(s,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fp extends Rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sv=new nn,hp=new Ru,iu=new ar,au=new W;class rv extends Un{constructor(t=new pn,i=new fp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),iu.copy(s.boundingSphere),iu.applyMatrix4(l),iu.radius+=c,t.ray.intersectsSphere(iu)===!1)return;sv.copy(l).invert(),hp.copy(t.ray).applyMatrix4(sv);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,S=s.attributes.position;if(p!==null){const g=Math.max(0,h.start),M=Math.min(p.count,h.start+h.count);for(let b=g,R=M;b<R;b++){const y=p.getX(b);au.fromBufferAttribute(S,y),ov(au,y,m,l,t,i,this)}}else{const g=Math.max(0,h.start),M=Math.min(S.count,h.start+h.count);for(let b=g,R=M;b<R;b++)au.fromBufferAttribute(S,b),ov(au,b,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function ov(r,t,i,s,l,c,h){const d=hp.distanceSqToPoint(r);if(d<i){const m=new W;hp.closestPointToPoint(r,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class px extends ni{constructor(t=[],i=tr,s,l,c,h,d,m,p,v){super(t,i,s,l,c,h,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lv extends ni{constructor(t,i,s,l,c,h,d,m,p){super(t,i,s,l,c,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lo extends ni{constructor(t,i,s=pa,l,c,h,d=jn,m=jn,p,v=Xa,S=1){if(v!==Xa&&v!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:t,height:i,depth:S};super(g,l,c,h,d,m,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class u1 extends lo{constructor(t,i=pa,s=tr,l,c,h=jn,d=jn,m,p=Xa){const v={width:t,height:t,depth:1},S=[v,v,v,v,v,v];super(t,t,i,s,l,c,h,d,m,p),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class mx extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class El extends pn{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],v=[],S=[];let g=0,M=0;b("z","y","x",-1,-1,s,i,t,h,c,0),b("z","y","x",1,-1,s,i,-t,h,c,1),b("x","z","y",1,1,t,s,i,l,h,2),b("x","z","y",1,-1,t,s,-i,l,h,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(v,3)),this.setAttribute("uv",new xn(S,2));function b(R,y,x,w,N,U,V,P,B,T,I){const K=U/B,G=V/T,$=U/2,ft=V/2,gt=P/2,Y=B+1,L=T+1;let z=0,nt=0;const vt=new W;for(let Tt=0;Tt<L;Tt++){const O=Tt*G-ft;for(let Q=0;Q<Y;Q++){const Mt=Q*K-$;vt[R]=Mt*w,vt[y]=O*N,vt[x]=gt,p.push(vt.x,vt.y,vt.z),vt[R]=0,vt[y]=0,vt[x]=P>0?1:-1,v.push(vt.x,vt.y,vt.z),S.push(Q/B),S.push(1-Tt/T),z+=1}}for(let Tt=0;Tt<T;Tt++)for(let O=0;O<B;O++){const Q=g+O+Y*Tt,Mt=g+O+Y*(Tt+1),Nt=g+(O+1)+Y*(Tt+1),Ot=g+(O+1)+Y*Tt;m.push(Q,Mt,Ot),m.push(Mt,Nt,Ot),nt+=6}d.addGroup(M,nt,I),M+=nt,g+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class f1{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=t;h++)s=this.getPoint(h/t),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=t*s[c-1];let d=0,m=c-1,p;for(;d<=m;)if(l=Math.floor(d+(m-d)/2),p=s[l]-h,p<0)d=l+1;else if(p>0)m=l-1;else{m=l;break}if(l=m,s[l]===h)return l/(c-1);const v=s[l],g=s[l+1]-v,M=(h-v)/g;return(l+M)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),m=i||(h.isVector2?new xe:new W);return m.copy(d).sub(h).normalize(),m}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new W,l=[],c=[],h=[],d=new W,m=new nn;for(let M=0;M<=t;M++){const b=M/t;l[M]=this.getTangentAt(b,new W)}c[0]=new W,h[0]=new W;let p=Number.MAX_VALUE;const v=Math.abs(l[0].x),S=Math.abs(l[0].y),g=Math.abs(l[0].z);v<=p&&(p=v,s.set(1,0,0)),S<=p&&(p=S,s.set(0,1,0)),g<=p&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let M=1;M<=t;M++){if(c[M]=c[M-1].clone(),h[M]=h[M-1].clone(),d.crossVectors(l[M-1],l[M]),d.length()>Number.EPSILON){d.normalize();const b=Math.acos(be(l[M-1].dot(l[M]),-1,1));c[M].applyMatrix4(m.makeRotationAxis(d,b))}h[M].crossVectors(l[M],c[M])}if(i===!0){let M=Math.acos(be(c[0].dot(c[t]),-1,1));M/=t,l[0].dot(d.crossVectors(c[0],c[t]))>0&&(M=-M);for(let b=1;b<=t;b++)c[b].applyMatrix4(m.makeRotationAxis(l[b],M*b)),h[b].crossVectors(l[b],c[b])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function h1(r,t){const i=1-r;return i*i*t}function d1(r,t){return 2*(1-r)*r*t}function p1(r,t){return r*r*t}function pd(r,t,i,s){return h1(r,t)+d1(r,i)+p1(r,s)}class m1 extends f1{constructor(t=new W,i=new W,s=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new W){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(pd(t,l.x,c.x,h.x),pd(t,l.y,c.y,h.y),pd(t,l.z,c.z,h.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends pn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,v=m+1,S=t/d,g=i/m,M=[],b=[],R=[],y=[];for(let x=0;x<v;x++){const w=x*g-h;for(let N=0;N<p;N++){const U=N*S-c;b.push(U,-w,0),R.push(0,0,1),y.push(N/d),y.push(1-x/m)}}for(let x=0;x<m;x++)for(let w=0;w<d;w++){const N=w+p*x,U=w+p*(x+1),V=w+1+p*(x+1),P=w+1+p*x;M.push(N,U,P),M.push(U,V,P)}this.setIndex(M),this.setAttribute("position",new xn(b,3)),this.setAttribute("normal",new xn(R,3)),this.setAttribute("uv",new xn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cu(t.width,t.height,t.widthSegments,t.heightSegments)}}class io extends pn{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],m=[],p=[],v=[];let S=t;const g=(i-t)/l,M=new W,b=new xe;for(let R=0;R<=l;R++){for(let y=0;y<=s;y++){const x=c+y/s*h;M.x=S*Math.cos(x),M.y=S*Math.sin(x),m.push(M.x,M.y,M.z),p.push(0,0,1),b.x=(M.x/i+1)/2,b.y=(M.y/i+1)/2,v.push(b.x,b.y)}S+=g}for(let R=0;R<l;R++){const y=R*(s+1);for(let x=0;x<s;x++){const w=x+y,N=w,U=w+s+1,V=w+s+2,P=w+1;d.push(N,U,P),d.push(U,V,P)}}this.setIndex(d),this.setAttribute("position",new xn(m,3)),this.setAttribute("normal",new xn(p,3)),this.setAttribute("uv",new xn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new io(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class la extends pn{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(h+d,Math.PI);let p=0;const v=[],S=new W,g=new W,M=[],b=[],R=[],y=[];for(let x=0;x<=s;x++){const w=[],N=x/s;let U=0;x===0&&h===0?U=.5/i:x===s&&m===Math.PI&&(U=-.5/i);for(let V=0;V<=i;V++){const P=V/i;S.x=-t*Math.cos(l+P*c)*Math.sin(h+N*d),S.y=t*Math.cos(h+N*d),S.z=t*Math.sin(l+P*c)*Math.sin(h+N*d),b.push(S.x,S.y,S.z),g.copy(S).normalize(),R.push(g.x,g.y,g.z),y.push(P+U,1-N),w.push(p++)}v.push(w)}for(let x=0;x<s;x++)for(let w=0;w<i;w++){const N=v[x][w+1],U=v[x][w],V=v[x+1][w],P=v[x+1][w+1];(x!==0||h>0)&&M.push(N,U,P),(x!==s-1||m<Math.PI)&&M.push(U,V,P)}this.setIndex(M),this.setAttribute("position",new xn(b,3)),this.setAttribute("normal",new xn(R,3)),this.setAttribute("uv",new xn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Op extends pn{constructor(t=1,i=.4,s=12,l=48,c=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const m=[],p=[],v=[],S=[],g=new W,M=new W,b=new W;for(let R=0;R<=s;R++){const y=h+R/s*d;for(let x=0;x<=l;x++){const w=x/l*c;M.x=(t+i*Math.cos(y))*Math.cos(w),M.y=(t+i*Math.cos(y))*Math.sin(w),M.z=i*Math.sin(y),p.push(M.x,M.y,M.z),g.x=t*Math.cos(w),g.y=t*Math.sin(w),b.subVectors(M,g).normalize(),v.push(b.x,b.y,b.z),S.push(x/l),S.push(R/s)}}for(let R=1;R<=s;R++)for(let y=1;y<=l;y++){const x=(l+1)*R+y-1,w=(l+1)*(R-1)+y-1,N=(l+1)*(R-1)+y,U=(l+1)*R+y;m.push(x,w,U),m.push(w,N,U)}this.setIndex(m),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(v,3)),this.setAttribute("uv",new xn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Op(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}function co(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];if(cv(l))l.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(cv(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function si(r){const t={};for(let i=0;i<r.length;i++){const s=co(r[i]);for(const l in s)t[l]=s[l]}return t}function cv(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function g1(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function gx(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const _1={clone:co,merge:si};var v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ma extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=co(t.uniforms),this.uniformsGroups=g1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class S1 extends ma{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hl extends Rs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ce(16777215),this.specular=new Ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lp,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=vp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class y1 extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class M1 extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class _x extends Un{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=i}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const md=new nn,uv=new W,fv=new W;class E1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lp,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;uv.setFromMatrixPosition(t.matrixWorld),i.position.copy(uv),fv.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(fv),i.updateMatrixWorld(),md.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md,i.coordinateSystem,i.reversedDepth),i.coordinateSystem===yl||i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(md)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const su=new W,ru=new uo,sa=new W;class vx extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=fa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(su,ru,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,sa.set(1,1,1)).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorld.decompose(su,ru,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ms=new W,hv=new xe,dv=new xe;class zi extends vx{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,i){return this.getViewBounds(t,hv,dv),i.subVectors(dv,hv)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(_l*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Pp extends vx{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class b1 extends E1{constructor(){super(new Pp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pv extends _x{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new b1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class T1 extends _x{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const $r=-90,to=1;class A1 extends Un{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new zi($r,to,t,i);l.layers=this.layers,this.add(l);const c=new zi($r,to,t,i);c.layers=this.layers,this.add(c);const h=new zi($r,to,t,i);h.layers=this.layers,this.add(h);const d=new zi($r,to,t,i);d.layers=this.layers,this.add(d);const m=new zi($r,to,t,i);m.layers=this.layers,this.add(m);const p=new zi($r,to,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(t===fa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===yl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,v]=this.children,S=t.getRenderTarget(),g=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(s,4,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),s.texture.generateMipmaps=R,t.setRenderTarget(s,5,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(S,g,M),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class R1 extends zi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const mv=new nn;class C1{constructor(t,i,s=0,l=1/0){this.ray=new Ru(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new Np,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Le("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return mv.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mv),this}intersectObject(t,i=!0,s=[]){return dp(t,this,s,i),s.sort(gv),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)dp(t[l],this,s,i);return s.sort(gv),s}}function gv(r,t){return r.distance-t.distance}function dp(r,t,i,s){let l=!0;if(r.layers.test(t.layers)&&r.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=r.children;for(let h=0,d=c.length;h<d;h++)dp(c[h],t,i,!0)}}class w1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,oe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}const Gp=class Gp{constructor(t,i,s,l){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let s=0;s<4;s++)this.elements[s]=t[s+i];return this}set(t,i,s,l){const c=this.elements;return c[0]=t,c[2]=i,c[1]=s,c[3]=l,this}};Gp.prototype.isMatrix2=!0;let _v=Gp;function vv(r,t,i,s){const l=D1(s);switch(i){case ax:return r*t;case Ep:return r*t/l.components*l.byteLength;case bp:return r*t/l.components*l.byteLength;case er:return r*t*2/l.components*l.byteLength;case Tp:return r*t*2/l.components*l.byteLength;case sx:return r*t*3/l.components*l.byteLength;case $i:return r*t*4/l.components*l.byteLength;case Ap:return r*t*4/l.components*l.byteLength;case uu:case fu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case hu:case du:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ld:case Pd:return Math.max(r,16)*Math.max(t,8)/4;case Ud:case Od:return Math.max(r,8)*Math.max(t,8)/2;case Id:case zd:case Fd:case Gd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Bd:case gu:case Hd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case kd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Xd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Wd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case qd:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Yd:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case jd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Zd:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Kd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Qd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Jd:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case $d:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case tp:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ep:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case np:case ip:case ap:return Math.ceil(r/4)*Math.ceil(t/4)*16;case sp:case rp:return Math.ceil(r/4)*Math.ceil(t/4)*8;case _u:case op:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function D1(r){switch(r){case Ai:case tx:return{byteLength:1,components:1};case xl:case ex:case ka:return{byteLength:2,components:1};case yp:case Mp:return{byteLength:2,components:4};case pa:case Sp:case Ji:return{byteLength:4,components:1};case nx:case ix:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_p}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_p);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xx(){let r=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function N1(r){const t=new WeakMap;function i(d,m){const p=d.array,v=d.usage,S=p.byteLength,g=r.createBuffer();r.bindBuffer(m,g),r.bufferData(m,p,v),d.onUploadCallback();let M;if(p instanceof Float32Array)M=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=r.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=r.SHORT;else if(p instanceof Uint32Array)M=r.UNSIGNED_INT;else if(p instanceof Int32Array)M=r.INT;else if(p instanceof Int8Array)M=r.BYTE;else if(p instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:S}}function s(d,m,p){const v=m.array,S=m.updateRanges;if(r.bindBuffer(p,d),S.length===0)r.bufferSubData(p,0,v);else{S.sort((M,b)=>M.start-b.start);let g=0;for(let M=1;M<S.length;M++){const b=S[g],R=S[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++g,S[g]=R)}S.length=g+1;for(let M=0,b=S.length;M<b;M++){const R=S[M];r.bufferSubData(p,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=t.get(d);m&&(r.deleteBuffer(m.buffer),t.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var U1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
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
#endif`,O1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,eE=`#define PI 3.141592653589793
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
} // validated`,nE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iE=`vec3 transformedNormal = objectNormal;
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
#endif`,aE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lE="gl_FragColor = linearToOutputTexel( gl_FragColor );",cE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uE=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pE=`#ifdef USE_ENVMAP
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
#endif`,mE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_E=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xE=`#ifdef USE_GRADIENTMAP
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
}`,SE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ME=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,EE=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,bE=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,TE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,DE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,NE=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,UE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OE=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,PE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VE=`#if defined( USE_POINTS_UV )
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
#endif`,kE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,YE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jE=`#ifdef USE_MORPHTARGETS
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
#endif`,ZE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,JE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eb=`#ifdef USE_NORMALMAP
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
#endif`,nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ab=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ob=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ub=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,db=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,_b=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,vb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,Sb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yb=`#ifdef USE_SKINNING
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
#endif`,Mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ab=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rb=`#ifdef USE_TRANSMISSION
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
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lb=`uniform sampler2D t2D;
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`#include <common>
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
}`,Fb=`#if DEPTH_PACKING == 3200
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
}`,Gb=`#define DISTANCE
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
}`,Hb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`uniform float scale;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,Yb=`uniform vec3 diffuse;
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
}`,jb=`#define LAMBERT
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
}`,Zb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Kb=`#define MATCAP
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
}`,Qb=`#define MATCAP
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
}`,Jb=`#define NORMAL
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
}`,$b=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tT=`#define PHONG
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
}`,eT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,nT=`#define STANDARD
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
}`,iT=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,aT=`#define TOON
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
}`,sT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,rT=`uniform float size;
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
}`,oT=`uniform vec3 diffuse;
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
}`,lT=`#include <common>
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
}`,cT=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,uT=`uniform float rotation;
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
}`,fT=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:U1,alphahash_pars_fragment:L1,alphamap_fragment:O1,alphamap_pars_fragment:P1,alphatest_fragment:I1,alphatest_pars_fragment:z1,aomap_fragment:B1,aomap_pars_fragment:F1,batching_pars_vertex:G1,batching_vertex:H1,begin_vertex:V1,beginnormal_vertex:k1,bsdfs:X1,iridescence_fragment:W1,bumpmap_pars_fragment:q1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:j1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:K1,color_fragment:Q1,color_pars_fragment:J1,color_pars_vertex:$1,color_vertex:tE,common:eE,cube_uv_reflection_fragment:nE,defaultnormal_vertex:iE,displacementmap_pars_vertex:aE,displacementmap_vertex:sE,emissivemap_fragment:rE,emissivemap_pars_fragment:oE,colorspace_fragment:lE,colorspace_pars_fragment:cE,envmap_fragment:uE,envmap_common_pars_fragment:fE,envmap_pars_fragment:hE,envmap_pars_vertex:dE,envmap_physical_pars_fragment:bE,envmap_vertex:pE,fog_vertex:mE,fog_pars_vertex:gE,fog_fragment:_E,fog_pars_fragment:vE,gradientmap_pars_fragment:xE,lightmap_pars_fragment:SE,lights_lambert_fragment:yE,lights_lambert_pars_fragment:ME,lights_pars_begin:EE,lights_toon_fragment:TE,lights_toon_pars_fragment:AE,lights_phong_fragment:RE,lights_phong_pars_fragment:CE,lights_physical_fragment:wE,lights_physical_pars_fragment:DE,lights_fragment_begin:NE,lights_fragment_maps:UE,lights_fragment_end:LE,lightprobes_pars_fragment:OE,logdepthbuf_fragment:PE,logdepthbuf_pars_fragment:IE,logdepthbuf_pars_vertex:zE,logdepthbuf_vertex:BE,map_fragment:FE,map_pars_fragment:GE,map_particle_fragment:HE,map_particle_pars_fragment:VE,metalnessmap_fragment:kE,metalnessmap_pars_fragment:XE,morphinstance_vertex:WE,morphcolor_vertex:qE,morphnormal_vertex:YE,morphtarget_pars_vertex:jE,morphtarget_vertex:ZE,normal_fragment_begin:KE,normal_fragment_maps:QE,normal_pars_fragment:JE,normal_pars_vertex:$E,normal_vertex:tb,normalmap_pars_fragment:eb,clearcoat_normal_fragment_begin:nb,clearcoat_normal_fragment_maps:ib,clearcoat_pars_fragment:ab,iridescence_pars_fragment:sb,opaque_fragment:rb,packing:ob,premultiplied_alpha_fragment:lb,project_vertex:cb,dithering_fragment:ub,dithering_pars_fragment:fb,roughnessmap_fragment:hb,roughnessmap_pars_fragment:db,shadowmap_pars_fragment:pb,shadowmap_pars_vertex:mb,shadowmap_vertex:gb,shadowmask_pars_fragment:_b,skinbase_vertex:vb,skinning_pars_vertex:xb,skinning_vertex:Sb,skinnormal_vertex:yb,specularmap_fragment:Mb,specularmap_pars_fragment:Eb,tonemapping_fragment:bb,tonemapping_pars_fragment:Tb,transmission_fragment:Ab,transmission_pars_fragment:Rb,uv_pars_fragment:Cb,uv_pars_vertex:wb,uv_vertex:Db,worldpos_vertex:Nb,background_vert:Ub,background_frag:Lb,backgroundCube_vert:Ob,backgroundCube_frag:Pb,cube_vert:Ib,cube_frag:zb,depth_vert:Bb,depth_frag:Fb,distance_vert:Gb,distance_frag:Hb,equirect_vert:Vb,equirect_frag:kb,linedashed_vert:Xb,linedashed_frag:Wb,meshbasic_vert:qb,meshbasic_frag:Yb,meshlambert_vert:jb,meshlambert_frag:Zb,meshmatcap_vert:Kb,meshmatcap_frag:Qb,meshnormal_vert:Jb,meshnormal_frag:$b,meshphong_vert:tT,meshphong_frag:eT,meshphysical_vert:nT,meshphysical_frag:iT,meshtoon_vert:aT,meshtoon_frag:sT,points_vert:rT,points_frag:oT,shadow_vert:lT,shadow_frag:cT,sprite_vert:uT,sprite_frag:fT},Yt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},ca={basic:{uniforms:si([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:si([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:si([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:si([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:si([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:si([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:si([Yt.points,Yt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:si([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:si([Yt.common,Yt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:si([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:si([Yt.sprite,Yt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:si([Yt.common,Yt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:si([Yt.lights,Yt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ca.physical={uniforms:si([ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const ou={r:0,b:0,g:0},hT=new nn,Sx=new pe;Sx.set(-1,0,0,0,1,0,0,0,1);function dT(r,t,i,s,l,c){const h=new Ce(0);let d=l===!0?0:1,m,p,v=null,S=0,g=null;function M(w){let N=w.isScene===!0?w.background:null;if(N&&N.isTexture){const U=w.backgroundBlurriness>0;N=t.get(N,U)}return N}function b(w){let N=!1;const U=M(w);U===null?y(h,d):U&&U.isColor&&(y(U,1),N=!0);const V=r.xr.getEnvironmentBlendMode();V==="additive"?i.buffers.color.setClear(0,0,0,1,c):V==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(r.autoClear||N)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function R(w,N){const U=M(N);U&&(U.isCubeTexture||U.mapping===Au)?(p===void 0&&(p=new vn(new El(1,1,1),new ma({name:"BackgroundCubeMaterial",uniforms:co(ca.backgroundCube.uniforms),vertexShader:ca.backgroundCube.vertexShader,fragmentShader:ca.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(V,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=U,p.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(hT.makeRotationFromEuler(N.backgroundRotation)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Sx),p.material.toneMapped=Oe.getTransfer(U.colorSpace)!==tn,(v!==U||S!==U.version||g!==r.toneMapping)&&(p.material.needsUpdate=!0,v=U,S=U.version,g=r.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new vn(new Cu(2,2),new ma({name:"BackgroundMaterial",uniforms:co(ca.background.uniforms),vertexShader:ca.background.vertexShader,fragmentShader:ca.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(U.colorSpace)!==tn,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(v!==U||S!==U.version||g!==r.toneMapping)&&(m.material.needsUpdate=!0,v=U,S=U.version,g=r.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function y(w,N){w.getRGB(ou,gx(r)),i.buffers.color.setClear(ou.r,ou.g,ou.b,N,c)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(w,N=1){h.set(w),d=N,y(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,y(h,d)},render:b,addToRenderList:R,dispose:x}}function pT(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=g(null);let c=l,h=!1;function d(G,$,ft,gt,Y){let L=!1;const z=S(G,gt,ft,$);c!==z&&(c=z,p(c.object)),L=M(G,gt,ft,Y),L&&b(G,gt,ft,Y),Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),(L||h)&&(h=!1,U(G,$,ft,gt),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function m(){return r.createVertexArray()}function p(G){return r.bindVertexArray(G)}function v(G){return r.deleteVertexArray(G)}function S(G,$,ft,gt){const Y=gt.wireframe===!0;let L=s[$.id];L===void 0&&(L={},s[$.id]=L);const z=G.isInstancedMesh===!0?G.id:0;let nt=L[z];nt===void 0&&(nt={},L[z]=nt);let vt=nt[ft.id];vt===void 0&&(vt={},nt[ft.id]=vt);let Tt=vt[Y];return Tt===void 0&&(Tt=g(m()),vt[Y]=Tt),Tt}function g(G){const $=[],ft=[],gt=[];for(let Y=0;Y<i;Y++)$[Y]=0,ft[Y]=0,gt[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:ft,attributeDivisors:gt,object:G,attributes:{},index:null}}function M(G,$,ft,gt){const Y=c.attributes,L=$.attributes;let z=0;const nt=ft.getAttributes();for(const vt in nt)if(nt[vt].location>=0){const O=Y[vt];let Q=L[vt];if(Q===void 0&&(vt==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),vt==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),O===void 0||O.attribute!==Q||Q&&O.data!==Q.data)return!0;z++}return c.attributesNum!==z||c.index!==gt}function b(G,$,ft,gt){const Y={},L=$.attributes;let z=0;const nt=ft.getAttributes();for(const vt in nt)if(nt[vt].location>=0){let O=L[vt];O===void 0&&(vt==="instanceMatrix"&&G.instanceMatrix&&(O=G.instanceMatrix),vt==="instanceColor"&&G.instanceColor&&(O=G.instanceColor));const Q={};Q.attribute=O,O&&O.data&&(Q.data=O.data),Y[vt]=Q,z++}c.attributes=Y,c.attributesNum=z,c.index=gt}function R(){const G=c.newAttributes;for(let $=0,ft=G.length;$<ft;$++)G[$]=0}function y(G){x(G,0)}function x(G,$){const ft=c.newAttributes,gt=c.enabledAttributes,Y=c.attributeDivisors;ft[G]=1,gt[G]===0&&(r.enableVertexAttribArray(G),gt[G]=1),Y[G]!==$&&(r.vertexAttribDivisor(G,$),Y[G]=$)}function w(){const G=c.newAttributes,$=c.enabledAttributes;for(let ft=0,gt=$.length;ft<gt;ft++)$[ft]!==G[ft]&&(r.disableVertexAttribArray(ft),$[ft]=0)}function N(G,$,ft,gt,Y,L,z){z===!0?r.vertexAttribIPointer(G,$,ft,Y,L):r.vertexAttribPointer(G,$,ft,gt,Y,L)}function U(G,$,ft,gt){R();const Y=gt.attributes,L=ft.getAttributes(),z=$.defaultAttributeValues;for(const nt in L){const vt=L[nt];if(vt.location>=0){let Tt=Y[nt];if(Tt===void 0&&(nt==="instanceMatrix"&&G.instanceMatrix&&(Tt=G.instanceMatrix),nt==="instanceColor"&&G.instanceColor&&(Tt=G.instanceColor)),Tt!==void 0){const O=Tt.normalized,Q=Tt.itemSize,Mt=t.get(Tt);if(Mt===void 0)continue;const Nt=Mt.buffer,Ot=Mt.type,ot=Mt.bytesPerElement,bt=Ot===r.INT||Ot===r.UNSIGNED_INT||Tt.gpuType===Sp;if(Tt.isInterleavedBufferAttribute){const Rt=Tt.data,qt=Rt.stride,re=Tt.offset;if(Rt.isInstancedInterleavedBuffer){for(let ie=0;ie<vt.locationSize;ie++)x(vt.location+ie,Rt.meshPerAttribute);G.isInstancedMesh!==!0&&gt._maxInstanceCount===void 0&&(gt._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let ie=0;ie<vt.locationSize;ie++)y(vt.location+ie);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let ie=0;ie<vt.locationSize;ie++)N(vt.location+ie,Q/vt.locationSize,Ot,O,qt*ot,(re+Q/vt.locationSize*ie)*ot,bt)}else{if(Tt.isInstancedBufferAttribute){for(let Rt=0;Rt<vt.locationSize;Rt++)x(vt.location+Rt,Tt.meshPerAttribute);G.isInstancedMesh!==!0&&gt._maxInstanceCount===void 0&&(gt._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Rt=0;Rt<vt.locationSize;Rt++)y(vt.location+Rt);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let Rt=0;Rt<vt.locationSize;Rt++)N(vt.location+Rt,Q/vt.locationSize,Ot,O,Q*ot,Q/vt.locationSize*Rt*ot,bt)}}else if(z!==void 0){const O=z[nt];if(O!==void 0)switch(O.length){case 2:r.vertexAttrib2fv(vt.location,O);break;case 3:r.vertexAttrib3fv(vt.location,O);break;case 4:r.vertexAttrib4fv(vt.location,O);break;default:r.vertexAttrib1fv(vt.location,O)}}}}w()}function V(){I();for(const G in s){const $=s[G];for(const ft in $){const gt=$[ft];for(const Y in gt){const L=gt[Y];for(const z in L)v(L[z].object),delete L[z];delete gt[Y]}}delete s[G]}}function P(G){if(s[G.id]===void 0)return;const $=s[G.id];for(const ft in $){const gt=$[ft];for(const Y in gt){const L=gt[Y];for(const z in L)v(L[z].object),delete L[z];delete gt[Y]}}delete s[G.id]}function B(G){for(const $ in s){const ft=s[$];for(const gt in ft){const Y=ft[gt];if(Y[G.id]===void 0)continue;const L=Y[G.id];for(const z in L)v(L[z].object),delete L[z];delete Y[G.id]}}}function T(G){for(const $ in s){const ft=s[$],gt=G.isInstancedMesh===!0?G.id:0,Y=ft[gt];if(Y!==void 0){for(const L in Y){const z=Y[L];for(const nt in z)v(z[nt].object),delete z[nt];delete Y[L]}delete ft[gt],Object.keys(ft).length===0&&delete s[$]}}}function I(){K(),h=!0,c!==l&&(c=l,p(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:K,dispose:V,releaseStatesOfGeometry:P,releaseStatesOfObject:T,releaseStatesOfProgram:B,initAttributes:R,enableAttribute:y,disableUnusedAttributes:w}}function mT(r,t,i){let s;function l(m){s=m}function c(m,p){r.drawArrays(s,m,p),i.update(p,s,1)}function h(m,p,v){v!==0&&(r.drawArraysInstanced(s,m,p,v),i.update(p,s,v))}function d(m,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,v);let g=0;for(let M=0;M<v;M++)g+=p[M];i.update(g,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function gT(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(B){return!(B!==$i&&s.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(B){const T=B===ka&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Ai&&s.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Ji&&!T)}function m(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(oe("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const S=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),U=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),V=r.getParameter(r.MAX_SAMPLES),P=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:w,maxVaryings:N,maxFragmentUniforms:U,maxSamples:V,samples:P}}function _T(r){const t=this;let i=null,s=0,l=!1,c=!1;const h=new Zs,d=new pe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,g){const M=S.length!==0||g||s!==0||l;return l=g,s=S.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,g){i=v(S,g,0)},this.setState=function(S,g,M){const b=S.clippingPlanes,R=S.clipIntersection,y=S.clipShadows,x=r.get(S);if(!l||b===null||b.length===0||c&&!y)c?v(null):p();else{const w=c?0:s,N=w*4;let U=x.clippingState||null;m.value=U,U=v(b,g,N,M);for(let V=0;V!==N;++V)U[V]=i[V];x.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=w}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(S,g,M,b){const R=S!==null?S.length:0;let y=null;if(R!==0){if(y=m.value,b!==!0||y===null){const x=M+R*4,w=g.matrixWorldInverse;d.getNormalMatrix(w),(y===null||y.length<x)&&(y=new Float32Array(x));for(let N=0,U=M;N!==R;++N,U+=4)h.copy(S[N]).applyMatrix4(w,d),h.normal.toArray(y,U),y[U+3]=h.constant}m.value=y,m.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,y}}const bs=4,xv=[.125,.215,.35,.446,.526,.582],Qs=20,vT=256,dl=new Pp,Sv=new Ce;let gd=null,_d=0,vd=0,xd=!1;const xT=new W;class yv{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=xT}=c;gd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(gd,_d,vd),this._renderer.xr.enabled=xd,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===tr||t.mapping===oo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ka,format:$i,colorSpace:vu,depthBuffer:!1},l=Mv(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mv(t,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ST(c)),this._blurMaterial=MT(c,t,i),this._ggxMaterial=yT(c,t,i)}return l}_compileMaterial(t){const i=new vn(new pn,t);this._renderer.compile(i,dl)}_sceneToCubeUV(t,i,s,l,c){const m=new zi(90,1,i,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],S=this._renderer,g=S.autoClear,M=S.toneMapping;S.getClearColor(Sv),S.toneMapping=ha,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(l),S.clearDepth(),S.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vn(new El,new oa({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,y=R.material;let x=!1;const w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,x=!0):(y.color.copy(Sv),x=!0);for(let N=0;N<6;N++){const U=N%3;U===0?(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[N],c.y,c.z)):U===1?(m.up.set(0,0,p[N]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[N],c.z)):(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[N]));const V=this._cubeSize;eo(l,U*V,N>2?V:0,V,V),S.setRenderTarget(l),x&&S.render(R,m),S.render(t,m)}S.toneMapping=M,S.autoClear=g,t.background=w}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===tr||t.mapping===oo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=bv()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ev());const c=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=c;const d=c.uniforms;d.envMap.value=t;const m=this._cubeSize;eo(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,dl)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(t,c-1,c);i.autoClear=s}_applyGGXFilter(t,i,s){const l=this._renderer,c=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[s];d.material=h;const m=h.uniforms,p=s/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),S=Math.sqrt(p*p-v*v),g=0+p*1.25,M=S*g,{_lodMax:b}=this,R=this._sizeLods[s],y=3*R*(s>b-bs?s-b+bs:0),x=4*(this._cubeSize-R);m.envMap.value=t.texture,m.roughness.value=M,m.mipInt.value=b-i,eo(c,y,x,3*R,2*R),l.setRenderTarget(c),l.render(d,dl),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=b-s,eo(t,y,x,3*R,2*R),l.setRenderTarget(t),l.render(d,dl)}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&Le("blur direction must be either latitudinal or longitudinal!");const v=3,S=this._lodMeshes[l];S.material=p;const g=p.uniforms,M=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Qs-1),R=c/b,y=isFinite(c)?1+Math.floor(v*R):Qs;y>Qs&&oe(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Qs}`);const x=[];let w=0;for(let B=0;B<Qs;++B){const T=B/R,I=Math.exp(-T*T/2);x.push(I),B===0?w+=I:B<y&&(w+=2*I)}for(let B=0;B<x.length;B++)x[B]=x[B]/w;g.envMap.value=t.texture,g.samples.value=y,g.weights.value=x,g.latitudinal.value=h==="latitudinal",d&&(g.poleAxis.value=d);const{_lodMax:N}=this;g.dTheta.value=b,g.mipInt.value=N-s;const U=this._sizeLods[l],V=3*U*(l>N-bs?l-N+bs:0),P=4*(this._cubeSize-U);eo(i,V,P,3*U,2*U),m.setRenderTarget(i),m.render(S,dl)}}function ST(r){const t=[],i=[],s=[];let l=r;const c=r-bs+1+xv.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);t.push(d);let m=1/d;h>r-bs?m=xv[h-r+bs-1]:h===0&&(m=0),i.push(m);const p=1/(d-2),v=-p,S=1+p,g=[v,v,S,v,S,S,v,v,S,S,v,S],M=6,b=6,R=3,y=2,x=1,w=new Float32Array(R*b*M),N=new Float32Array(y*b*M),U=new Float32Array(x*b*M);for(let P=0;P<M;P++){const B=P%3*2/3-1,T=P>2?0:-1,I=[B,T,0,B+2/3,T,0,B+2/3,T+1,0,B,T,0,B+2/3,T+1,0,B,T+1,0];w.set(I,R*b*P),N.set(g,y*b*P);const K=[P,P,P,P,P,P];U.set(K,x*b*P)}const V=new pn;V.setAttribute("position",new Yn(w,R)),V.setAttribute("uv",new Yn(N,y)),V.setAttribute("faceIndex",new Yn(U,x)),s.push(new vn(V,null)),l>bs&&l--}return{lodMeshes:s,sizeLods:t,sigmas:i}}function Mv(r,t,i){const s=new da(r,t,i);return s.texture.mapping=Au,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function eo(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function yT(r,t,i){return new ma({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vT,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function MT(r,t,i){const s=new Float32Array(Qs),l=new W(0,1,0);return new ma({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function Ev(){return new ma({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function bv(){return new ma({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}class yx extends da{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new px(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new El(5,5,5),c=new ma({name:"CubemapFromEquirect",uniforms:co(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:Ga});c.uniforms.tEquirect.value=i;const h=new vn(l,c),d=i.minFilter;return i.minFilter===Js&&(i.minFilter=ei),new A1(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}function ET(r){let t=new WeakMap,i=new WeakMap,s=null;function l(g,M=!1){return g==null?null:M?h(g):c(g)}function c(g){if(g&&g.isTexture){const M=g.mapping;if(M===Hh||M===Vh)if(t.has(g)){const b=t.get(g).texture;return d(b,g.mapping)}else{const b=g.image;if(b&&b.height>0){const R=new yx(b.height);return R.fromEquirectangularTexture(r,g),t.set(g,R),g.addEventListener("dispose",p),d(R.texture,g.mapping)}else return null}}return g}function h(g){if(g&&g.isTexture){const M=g.mapping,b=M===Hh||M===Vh,R=M===tr||M===oo;if(b||R){let y=i.get(g);const x=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return s===null&&(s=new yv(r)),y=b?s.fromEquirectangular(g,y):s.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),y.texture;if(y!==void 0)return y.texture;{const w=g.image;return b&&w&&w.height>0||R&&w&&m(w)?(s===null&&(s=new yv(r)),y=b?s.fromEquirectangular(g):s.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),g.addEventListener("dispose",v),y.texture):null}}}return g}function d(g,M){return M===Hh?g.mapping=tr:M===Vh&&(g.mapping=oo),g}function m(g){let M=0;const b=6;for(let R=0;R<b;R++)g[R]!==void 0&&M++;return M===b}function p(g){const M=g.target;M.removeEventListener("dispose",p);const b=t.get(M);b!==void 0&&(t.delete(M),b.dispose())}function v(g){const M=g.target;M.removeEventListener("dispose",v);const b=i.get(M);b!==void 0&&(i.delete(M),b.dispose())}function S(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:S}}function bT(r){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=r.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&up("WebGLRenderer: "+s+" extension not supported."),l}}}function TT(r,t,i,s){const l={},c=new WeakMap;function h(S){const g=S.target;g.index!==null&&t.remove(g.index);for(const b in g.attributes)t.remove(g.attributes[b]);g.removeEventListener("dispose",h),delete l[g.id];const M=c.get(g);M&&(t.remove(M),c.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function d(S,g){return l[g.id]===!0||(g.addEventListener("dispose",h),l[g.id]=!0,i.memory.geometries++),g}function m(S){const g=S.attributes;for(const M in g)t.update(g[M],r.ARRAY_BUFFER)}function p(S){const g=[],M=S.index,b=S.attributes.position;let R=0;if(b===void 0)return;if(M!==null){const w=M.array;R=M.version;for(let N=0,U=w.length;N<U;N+=3){const V=w[N+0],P=w[N+1],B=w[N+2];g.push(V,P,P,B,B,V)}}else{const w=b.array;R=b.version;for(let N=0,U=w.length/3-1;N<U;N+=3){const V=N+0,P=N+1,B=N+2;g.push(V,P,P,B,B,V)}}const y=new(b.count>=65535?ux:cx)(g,1);y.version=R;const x=c.get(S);x&&t.remove(x),c.set(S,y)}function v(S){const g=c.get(S);if(g){const M=S.index;M!==null&&g.version<M.version&&p(S)}else p(S);return c.get(S)}return{get:d,update:m,getWireframeAttribute:v}}function AT(r,t,i){let s;function l(S){s=S}let c,h;function d(S){c=S.type,h=S.bytesPerElement}function m(S,g){r.drawElements(s,g,c,S*h),i.update(g,s,1)}function p(S,g,M){M!==0&&(r.drawElementsInstanced(s,g,c,S*h,M),i.update(g,s,M))}function v(S,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,c,S,0,M);let R=0;for(let y=0;y<M;y++)R+=g[y];i.update(R,s,1)}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function RT(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:Le("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function CT(r,t,i){const s=new WeakMap,l=new bn;function c(h,d,m){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=v!==void 0?v.length:0;let g=s.get(d);if(g===void 0||g.count!==S){let K=function(){T.dispose(),s.delete(d),d.removeEventListener("dispose",K)};var M=K;g!==void 0&&g.texture.dispose();const b=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],w=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let U=0;b===!0&&(U=1),R===!0&&(U=2),y===!0&&(U=3);let V=d.attributes.position.count*U,P=1;V>t.maxTextureSize&&(P=Math.ceil(V/t.maxTextureSize),V=t.maxTextureSize);const B=new Float32Array(V*P*4*S),T=new ox(B,V,P,S);T.type=Ji,T.needsUpdate=!0;const I=U*4;for(let G=0;G<S;G++){const $=x[G],ft=w[G],gt=N[G],Y=V*P*4*G;for(let L=0;L<$.count;L++){const z=L*I;b===!0&&(l.fromBufferAttribute($,L),B[Y+z+0]=l.x,B[Y+z+1]=l.y,B[Y+z+2]=l.z,B[Y+z+3]=0),R===!0&&(l.fromBufferAttribute(ft,L),B[Y+z+4]=l.x,B[Y+z+5]=l.y,B[Y+z+6]=l.z,B[Y+z+7]=0),y===!0&&(l.fromBufferAttribute(gt,L),B[Y+z+8]=l.x,B[Y+z+9]=l.y,B[Y+z+10]=l.z,B[Y+z+11]=gt.itemSize===4?l.w:1)}}g={count:S,texture:T,size:new xe(V,P)},s.set(d,g),d.addEventListener("dispose",K)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let b=0;for(let y=0;y<p.length;y++)b+=p[y];const R=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(r,"morphTargetBaseInfluence",R),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}return{update:c}}function wT(r,t,i,s,l){let c=new WeakMap;function h(p){const v=l.render.frame,S=p.geometry,g=t.get(p,S);if(c.get(g)!==v&&(t.update(g),c.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==v&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const M=p.skeleton;c.get(M)!==v&&(M.update(),c.set(M,v))}return g}function d(){c=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const DT={[Yv]:"LINEAR_TONE_MAPPING",[jv]:"REINHARD_TONE_MAPPING",[Zv]:"CINEON_TONE_MAPPING",[xp]:"ACES_FILMIC_TONE_MAPPING",[Qv]:"AGX_TONE_MAPPING",[Jv]:"NEUTRAL_TONE_MAPPING",[Kv]:"CUSTOM_TONE_MAPPING"};function NT(r,t,i,s,l){const c=new da(t,i,{type:r,depthBuffer:s,stencilBuffer:l,depthTexture:s?new lo(t,i):void 0}),h=new da(t,i,{type:ka,depthBuffer:!1,stencilBuffer:!1}),d=new pn;d.setAttribute("position",new xn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new xn([0,2,0,0,2,0],2));const m=new S1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new vn(d,m),v=new Pp(-1,1,1,-1,0,1);let S=null,g=null,M=!1,b,R=null,y=[],x=!1;this.setSize=function(w,N){c.setSize(w,N),h.setSize(w,N);for(let U=0;U<y.length;U++){const V=y[U];V.setSize&&V.setSize(w,N)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;const N=c.width,U=c.height;for(let V=0;V<y.length;V++){const P=y[V];P.setSize&&P.setSize(N,U)}},this.begin=function(w,N){if(M||w.toneMapping===ha&&y.length===0)return!1;if(R=N,N!==null){const U=N.width,V=N.height;(c.width!==U||c.height!==V)&&this.setSize(U,V)}return x===!1&&w.setRenderTarget(c),b=w.toneMapping,w.toneMapping=ha,!0},this.hasRenderPass=function(){return x},this.end=function(w,N){w.toneMapping=b,M=!0;let U=c,V=h;for(let P=0;P<y.length;P++){const B=y[P];if(B.enabled!==!1&&(B.render(w,V,U,N),B.needsSwap!==!1)){const T=U;U=V,V=T}}if(S!==w.outputColorSpace||g!==w.toneMapping){S=w.outputColorSpace,g=w.toneMapping,m.defines={},Oe.getTransfer(S)===tn&&(m.defines.SRGB_TRANSFER="");const P=DT[g];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(R),w.render(p,v),R=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),h.dispose(),d.dispose(),m.dispose()}}const Mx=new ni,pp=new lo(1,1),Ex=new ox,bx=new kM,Tx=new px,Tv=[],Av=[],Rv=new Float32Array(16),Cv=new Float32Array(9),wv=new Float32Array(4);function fo(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=Tv[l];if(c===void 0&&(c=new Float32Array(l),Tv[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,r[h].toArray(c,d)}return c}function Bn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function Fn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function Du(r,t){let i=Av[t];i===void 0&&(i=new Int32Array(t),Av[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function UT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function LT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bn(i,t))return;r.uniform2fv(this.addr,t),Fn(i,t)}}function OT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Bn(i,t))return;r.uniform3fv(this.addr,t),Fn(i,t)}}function PT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bn(i,t))return;r.uniform4fv(this.addr,t),Fn(i,t)}}function IT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Bn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),Fn(i,t)}else{if(Bn(i,s))return;wv.set(s),r.uniformMatrix2fv(this.addr,!1,wv),Fn(i,s)}}function zT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Bn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),Fn(i,t)}else{if(Bn(i,s))return;Cv.set(s),r.uniformMatrix3fv(this.addr,!1,Cv),Fn(i,s)}}function BT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(Bn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),Fn(i,t)}else{if(Bn(i,s))return;Rv.set(s),r.uniformMatrix4fv(this.addr,!1,Rv),Fn(i,s)}}function FT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function GT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bn(i,t))return;r.uniform2iv(this.addr,t),Fn(i,t)}}function HT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Bn(i,t))return;r.uniform3iv(this.addr,t),Fn(i,t)}}function VT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bn(i,t))return;r.uniform4iv(this.addr,t),Fn(i,t)}}function kT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function XT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bn(i,t))return;r.uniform2uiv(this.addr,t),Fn(i,t)}}function WT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Bn(i,t))return;r.uniform3uiv(this.addr,t),Fn(i,t)}}function qT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bn(i,t))return;r.uniform4uiv(this.addr,t),Fn(i,t)}}function YT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(pp.compareFunction=i.isReversedDepthBuffer()?Cp:Rp,c=pp):c=Mx,i.setTexture2D(t||c,l)}function jT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||bx,l)}function ZT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||Tx,l)}function KT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||Ex,l)}function QT(r){switch(r){case 5126:return UT;case 35664:return LT;case 35665:return OT;case 35666:return PT;case 35674:return IT;case 35675:return zT;case 35676:return BT;case 5124:case 35670:return FT;case 35667:case 35671:return GT;case 35668:case 35672:return HT;case 35669:case 35673:return VT;case 5125:return kT;case 36294:return XT;case 36295:return WT;case 36296:return qT;case 35678:case 36198:case 36298:case 36306:case 35682:return YT;case 35679:case 36299:case 36307:return jT;case 35680:case 36300:case 36308:case 36293:return ZT;case 36289:case 36303:case 36311:case 36292:return KT}}function JT(r,t){r.uniform1fv(this.addr,t)}function $T(r,t){const i=fo(t,this.size,2);r.uniform2fv(this.addr,i)}function tA(r,t){const i=fo(t,this.size,3);r.uniform3fv(this.addr,i)}function eA(r,t){const i=fo(t,this.size,4);r.uniform4fv(this.addr,i)}function nA(r,t){const i=fo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function iA(r,t){const i=fo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function aA(r,t){const i=fo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function sA(r,t){r.uniform1iv(this.addr,t)}function rA(r,t){r.uniform2iv(this.addr,t)}function oA(r,t){r.uniform3iv(this.addr,t)}function lA(r,t){r.uniform4iv(this.addr,t)}function cA(r,t){r.uniform1uiv(this.addr,t)}function uA(r,t){r.uniform2uiv(this.addr,t)}function fA(r,t){r.uniform3uiv(this.addr,t)}function hA(r,t){r.uniform4uiv(this.addr,t)}function dA(r,t,i){const s=this.cache,l=t.length,c=Du(i,l);Bn(s,c)||(r.uniform1iv(this.addr,c),Fn(s,c));let h;this.type===r.SAMPLER_2D_SHADOW?h=pp:h=Mx;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,c[d])}function pA(r,t,i){const s=this.cache,l=t.length,c=Du(i,l);Bn(s,c)||(r.uniform1iv(this.addr,c),Fn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||bx,c[h])}function mA(r,t,i){const s=this.cache,l=t.length,c=Du(i,l);Bn(s,c)||(r.uniform1iv(this.addr,c),Fn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||Tx,c[h])}function gA(r,t,i){const s=this.cache,l=t.length,c=Du(i,l);Bn(s,c)||(r.uniform1iv(this.addr,c),Fn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||Ex,c[h])}function _A(r){switch(r){case 5126:return JT;case 35664:return $T;case 35665:return tA;case 35666:return eA;case 35674:return nA;case 35675:return iA;case 35676:return aA;case 5124:case 35670:return sA;case 35667:case 35671:return rA;case 35668:case 35672:return oA;case 35669:case 35673:return lA;case 5125:return cA;case 36294:return uA;case 36295:return fA;case 36296:return hA;case 35678:case 36198:case 36298:case 36306:case 35682:return dA;case 35679:case 36299:case 36307:return pA;case 35680:case 36300:case 36308:case 36293:return mA;case 36289:case 36303:case 36311:case 36292:return gA}}class vA{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=QT(i.type)}}class xA{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=_A(i.type)}}class SA{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Sd=/(\w+)(\])?(\[|\.)?/g;function Dv(r,t){r.seq.push(t),r.map[t.id]=t}function yA(r,t,i){const s=r.name,l=s.length;for(Sd.lastIndex=0;;){const c=Sd.exec(s),h=Sd.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){Dv(i,p===void 0?new vA(d,r,t):new xA(d,r,t));break}else{let S=i.map[d];S===void 0&&(S=new SA(d),Dv(i,S)),i=S}}}class pu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),m=t.getUniformLocation(i,d.name);yA(d,m,this)}const l=[],c=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function Nv(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const MA=37297;let EA=0;function bA(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Uv=new pe;function TA(r){Oe._getMatrix(Uv,Oe.workingColorSpace,r);const t=`mat3( ${Uv.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(r)){case xu:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Lv(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+bA(r.getShaderSource(t),d)}else return c}function AA(r,t){const i=TA(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const RA={[Yv]:"Linear",[jv]:"Reinhard",[Zv]:"Cineon",[xp]:"ACESFilmic",[Qv]:"AgX",[Jv]:"Neutral",[Kv]:"Custom"};function CA(r,t){const i=RA[t];return i===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const lu=new W;function wA(){Oe.getLuminanceCoefficients(lu);const r=lu.x.toFixed(4),t=lu.y.toFixed(4),i=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function NA(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function UA(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),h=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:r.getAttribLocation(t,h),locationSize:d}}return i}function gl(r){return r!==""}function Ov(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pv(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const LA=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(r){return r.replace(LA,PA)}const OA=new Map;function PA(r,t){let i=Me[t];if(i===void 0){const s=OA.get(t);if(s!==void 0)i=Me[s],oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return mp(i)}const IA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iv(r){return r.replace(IA,zA)}function zA(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function zv(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const BA={[cu]:"SHADOWMAP_TYPE_PCF",[ml]:"SHADOWMAP_TYPE_VSM"};function FA(r){return BA[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const GA={[tr]:"ENVMAP_TYPE_CUBE",[oo]:"ENVMAP_TYPE_CUBE",[Au]:"ENVMAP_TYPE_CUBE_UV"};function HA(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":GA[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const VA={[oo]:"ENVMAP_MODE_REFRACTION"};function kA(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":VA[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const XA={[vp]:"ENVMAP_BLENDING_MULTIPLY",[oM]:"ENVMAP_BLENDING_MIX",[lM]:"ENVMAP_BLENDING_ADD"};function WA(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":XA[r.combine]||"ENVMAP_BLENDING_NONE"}function qA(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function YA(r,t,i,s){const l=r.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=FA(i),p=HA(i),v=kA(i),S=WA(i),g=qA(i),M=DA(i),b=NA(c),R=l.createProgram();let y,x,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(gl).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(gl).join(`
`),x.length>0&&(x+=`
`)):(y=[zv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),x=[zv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+S:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ha?"#define TONE_MAPPING":"",i.toneMapping!==ha?Me.tonemapping_pars_fragment:"",i.toneMapping!==ha?CA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,AA("linearToOutputTexel",i.outputColorSpace),wA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(gl).join(`
`)),h=mp(h),h=Ov(h,i),h=Pv(h,i),d=mp(d),d=Ov(d,i),d=Pv(d,i),h=Iv(h),d=Iv(d),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",i.glslVersion===L_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===L_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=w+y+h,U=w+x+d,V=Nv(l,l.VERTEX_SHADER,N),P=Nv(l,l.FRAGMENT_SHADER,U);l.attachShader(R,V),l.attachShader(R,P),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function B(G){if(r.debug.checkShaderErrors){const $=l.getProgramInfoLog(R)||"",ft=l.getShaderInfoLog(V)||"",gt=l.getShaderInfoLog(P)||"",Y=$.trim(),L=ft.trim(),z=gt.trim();let nt=!0,vt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(nt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,R,V,P);else{const Tt=Lv(l,V,"vertex"),O=Lv(l,P,"fragment");Le("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+Y+`
`+Tt+`
`+O)}else Y!==""?oe("WebGLProgram: Program Info Log:",Y):(L===""||z==="")&&(vt=!1);vt&&(G.diagnostics={runnable:nt,programLog:Y,vertexShader:{log:L,prefix:y},fragmentShader:{log:z,prefix:x}})}l.deleteShader(V),l.deleteShader(P),T=new pu(l,R),I=UA(l,R)}let T;this.getUniforms=function(){return T===void 0&&B(this),T};let I;this.getAttributes=function(){return I===void 0&&B(this),I};let K=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=l.getProgramParameter(R,MA)),K},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=EA++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=V,this.fragmentShader=P,this}let jA=0;class ZA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new KA(t),i.set(t,s)),s}}class KA{constructor(t){this.id=jA++,this.code=t,this.usedTimes=0}}function QA(r){return r===er||r===gu||r===_u}function JA(r,t,i,s,l,c){const h=new Np,d=new ZA,m=new Set,p=[],v=new Map,S=s.logarithmicDepthBuffer;let g=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return m.add(T),T===0?"uv":`uv${T}`}function R(T,I,K,G,$,ft){const gt=G.fog,Y=$.geometry,L=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,z=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,nt=t.get(T.envMap||L,z),vt=nt&&nt.mapping===Au?nt.image.height:null,Tt=M[T.type];T.precision!==null&&(g=s.getMaxPrecision(T.precision),g!==T.precision&&oe("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const O=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Q=O!==void 0?O.length:0;let Mt=0;Y.morphAttributes.position!==void 0&&(Mt=1),Y.morphAttributes.normal!==void 0&&(Mt=2),Y.morphAttributes.color!==void 0&&(Mt=3);let Nt,Ot,ot,bt;if(Tt){const ce=ca[Tt];Nt=ce.vertexShader,Ot=ce.fragmentShader}else Nt=T.vertexShader,Ot=T.fragmentShader,d.update(T),ot=d.getVertexShaderID(T),bt=d.getFragmentShaderID(T);const Rt=r.getRenderTarget(),qt=r.state.buffers.depth.getReversed(),re=$.isInstancedMesh===!0,ie=$.isBatchedMesh===!0,Ge=!!T.map,me=!!T.matcap,Se=!!nt,He=!!T.aoMap,fe=!!T.lightMap,ln=!!T.bumpMap,We=!!T.normalMap,Sn=!!T.displacementMap,X=!!T.emissiveMap,qe=!!T.metalnessMap,Ee=!!T.roughnessMap,Ie=T.anisotropy>0,Dt=T.clearcoat>0,Ye=T.dispersion>0,D=T.iridescence>0,E=T.sheen>0,Z=T.transmission>0,_t=Ie&&!!T.anisotropyMap,At=Dt&&!!T.clearcoatMap,Ut=Dt&&!!T.clearcoatNormalMap,zt=Dt&&!!T.clearcoatRoughnessMap,ut=D&&!!T.iridescenceMap,ht=D&&!!T.iridescenceThicknessMap,Ft=E&&!!T.sheenColorMap,Gt=E&&!!T.sheenRoughnessMap,Pt=!!T.specularMap,Lt=!!T.specularColorMap,he=!!T.specularIntensityMap,le=Z&&!!T.transmissionMap,ye=Z&&!!T.thicknessMap,H=!!T.gradientMap,Ct=!!T.alphaMap,dt=T.alphaTest>0,Xt=!!T.alphaHash,Bt=!!T.extensions;let Et=ha;T.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Et=r.toneMapping);const Qt={shaderID:Tt,shaderType:T.type,shaderName:T.name,vertexShader:Nt,fragmentShader:Ot,defines:T.defines,customVertexShaderID:ot,customFragmentShaderID:bt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:ie,batchingColor:ie&&$._colorsTexture!==null,instancing:re,instancingColor:re&&$.instanceColor!==null,instancingMorph:re&&$.morphTexture!==null,outputColorSpace:Rt===null?r.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Ge,matcap:me,envMap:Se,envMapMode:Se&&nt.mapping,envMapCubeUVHeight:vt,aoMap:He,lightMap:fe,bumpMap:ln,normalMap:We,displacementMap:Sn,emissiveMap:X,normalMapObjectSpace:We&&T.normalMapType===fM,normalMapTangentSpace:We&&T.normalMapType===lp,packedNormalMap:We&&T.normalMapType===lp&&QA(T.normalMap.format),metalnessMap:qe,roughnessMap:Ee,anisotropy:Ie,anisotropyMap:_t,clearcoat:Dt,clearcoatMap:At,clearcoatNormalMap:Ut,clearcoatRoughnessMap:zt,dispersion:Ye,iridescence:D,iridescenceMap:ut,iridescenceThicknessMap:ht,sheen:E,sheenColorMap:Ft,sheenRoughnessMap:Gt,specularMap:Pt,specularColorMap:Lt,specularIntensityMap:he,transmission:Z,transmissionMap:le,thicknessMap:ye,gradientMap:H,opaque:T.transparent===!1&&T.blending===ao&&T.alphaToCoverage===!1,alphaMap:Ct,alphaTest:dt,alphaHash:Xt,combine:T.combine,mapUv:Ge&&b(T.map.channel),aoMapUv:He&&b(T.aoMap.channel),lightMapUv:fe&&b(T.lightMap.channel),bumpMapUv:ln&&b(T.bumpMap.channel),normalMapUv:We&&b(T.normalMap.channel),displacementMapUv:Sn&&b(T.displacementMap.channel),emissiveMapUv:X&&b(T.emissiveMap.channel),metalnessMapUv:qe&&b(T.metalnessMap.channel),roughnessMapUv:Ee&&b(T.roughnessMap.channel),anisotropyMapUv:_t&&b(T.anisotropyMap.channel),clearcoatMapUv:At&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&b(T.sheenRoughnessMap.channel),specularMapUv:Pt&&b(T.specularMap.channel),specularColorMapUv:Lt&&b(T.specularColorMap.channel),specularIntensityMapUv:he&&b(T.specularIntensityMap.channel),transmissionMapUv:le&&b(T.transmissionMap.channel),thicknessMapUv:ye&&b(T.thicknessMap.channel),alphaMapUv:Ct&&b(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(We||Ie),vertexNormals:!!Y.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!Y.attributes.uv&&(Ge||Ct),fog:!!gt,useFog:T.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||Y.attributes.normal===void 0&&We===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:qt,skinning:$.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Mt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:ft.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:r.shadowMap.enabled&&K.length>0,shadowMapType:r.shadowMap.type,toneMapping:Et,decodeVideoTexture:Ge&&T.map.isVideoTexture===!0&&Oe.getTransfer(T.map.colorSpace)===tn,decodeVideoTextureEmissive:X&&T.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(T.emissiveMap.colorSpace)===tn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pi,flipSided:T.side===ri,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Bt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&T.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Qt.vertexUv1s=m.has(1),Qt.vertexUv2s=m.has(2),Qt.vertexUv3s=m.has(3),m.clear(),Qt}function y(T){const I=[];if(T.shaderID?I.push(T.shaderID):(I.push(T.customVertexShaderID),I.push(T.customFragmentShaderID)),T.defines!==void 0)for(const K in T.defines)I.push(K),I.push(T.defines[K]);return T.isRawShaderMaterial===!1&&(x(I,T),w(I,T),I.push(r.outputColorSpace)),I.push(T.customProgramCacheKey),I.join()}function x(T,I){T.push(I.precision),T.push(I.outputColorSpace),T.push(I.envMapMode),T.push(I.envMapCubeUVHeight),T.push(I.mapUv),T.push(I.alphaMapUv),T.push(I.lightMapUv),T.push(I.aoMapUv),T.push(I.bumpMapUv),T.push(I.normalMapUv),T.push(I.displacementMapUv),T.push(I.emissiveMapUv),T.push(I.metalnessMapUv),T.push(I.roughnessMapUv),T.push(I.anisotropyMapUv),T.push(I.clearcoatMapUv),T.push(I.clearcoatNormalMapUv),T.push(I.clearcoatRoughnessMapUv),T.push(I.iridescenceMapUv),T.push(I.iridescenceThicknessMapUv),T.push(I.sheenColorMapUv),T.push(I.sheenRoughnessMapUv),T.push(I.specularMapUv),T.push(I.specularColorMapUv),T.push(I.specularIntensityMapUv),T.push(I.transmissionMapUv),T.push(I.thicknessMapUv),T.push(I.combine),T.push(I.fogExp2),T.push(I.sizeAttenuation),T.push(I.morphTargetsCount),T.push(I.morphAttributeCount),T.push(I.numDirLights),T.push(I.numPointLights),T.push(I.numSpotLights),T.push(I.numSpotLightMaps),T.push(I.numHemiLights),T.push(I.numRectAreaLights),T.push(I.numDirLightShadows),T.push(I.numPointLightShadows),T.push(I.numSpotLightShadows),T.push(I.numSpotLightShadowsWithMaps),T.push(I.numLightProbes),T.push(I.shadowMapType),T.push(I.toneMapping),T.push(I.numClippingPlanes),T.push(I.numClipIntersection),T.push(I.depthPacking)}function w(T,I){h.disableAll(),I.instancing&&h.enable(0),I.instancingColor&&h.enable(1),I.instancingMorph&&h.enable(2),I.matcap&&h.enable(3),I.envMap&&h.enable(4),I.normalMapObjectSpace&&h.enable(5),I.normalMapTangentSpace&&h.enable(6),I.clearcoat&&h.enable(7),I.iridescence&&h.enable(8),I.alphaTest&&h.enable(9),I.vertexColors&&h.enable(10),I.vertexAlphas&&h.enable(11),I.vertexUv1s&&h.enable(12),I.vertexUv2s&&h.enable(13),I.vertexUv3s&&h.enable(14),I.vertexTangents&&h.enable(15),I.anisotropy&&h.enable(16),I.alphaHash&&h.enable(17),I.batching&&h.enable(18),I.dispersion&&h.enable(19),I.batchingColor&&h.enable(20),I.gradientMap&&h.enable(21),I.packedNormalMap&&h.enable(22),I.vertexNormals&&h.enable(23),T.push(h.mask),h.disableAll(),I.fog&&h.enable(0),I.useFog&&h.enable(1),I.flatShading&&h.enable(2),I.logarithmicDepthBuffer&&h.enable(3),I.reversedDepthBuffer&&h.enable(4),I.skinning&&h.enable(5),I.morphTargets&&h.enable(6),I.morphNormals&&h.enable(7),I.morphColors&&h.enable(8),I.premultipliedAlpha&&h.enable(9),I.shadowMapEnabled&&h.enable(10),I.doubleSided&&h.enable(11),I.flipSided&&h.enable(12),I.useDepthPacking&&h.enable(13),I.dithering&&h.enable(14),I.transmission&&h.enable(15),I.sheen&&h.enable(16),I.opaque&&h.enable(17),I.pointsUvs&&h.enable(18),I.decodeVideoTexture&&h.enable(19),I.decodeVideoTextureEmissive&&h.enable(20),I.alphaToCoverage&&h.enable(21),I.numLightProbeGrids>0&&h.enable(22),T.push(h.mask)}function N(T){const I=M[T.type];let K;if(I){const G=ca[I];K=_1.clone(G.uniforms)}else K=T.uniforms;return K}function U(T,I){let K=v.get(I);return K!==void 0?++K.usedTimes:(K=new YA(r,I,T,l),p.push(K),v.set(I,K)),K}function V(T){if(--T.usedTimes===0){const I=p.indexOf(T);p[I]=p[p.length-1],p.pop(),v.delete(T.cacheKey),T.destroy()}}function P(T){d.remove(T)}function B(){d.dispose()}return{getParameters:R,getProgramCacheKey:y,getUniforms:N,acquireProgram:U,releaseProgram:V,releaseShaderCache:P,programs:p,dispose:B}}function $A(){let r=new WeakMap;function t(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,m){r.get(h)[d]=m}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function t2(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Bv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Fv(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function d(g,M,b,R,y,x){let w=r[t];return w===void 0?(w={id:g.id,object:g,geometry:M,material:b,materialVariant:h(g),groupOrder:R,renderOrder:g.renderOrder,z:y,group:x},r[t]=w):(w.id=g.id,w.object=g,w.geometry=M,w.material=b,w.materialVariant=h(g),w.groupOrder=R,w.renderOrder=g.renderOrder,w.z=y,w.group=x),t++,w}function m(g,M,b,R,y,x){const w=d(g,M,b,R,y,x);b.transmission>0?s.push(w):b.transparent===!0?l.push(w):i.push(w)}function p(g,M,b,R,y,x){const w=d(g,M,b,R,y,x);b.transmission>0?s.unshift(w):b.transparent===!0?l.unshift(w):i.unshift(w)}function v(g,M){i.length>1&&i.sort(g||t2),s.length>1&&s.sort(M||Bv),l.length>1&&l.sort(M||Bv)}function S(){for(let g=t,M=r.length;g<M;g++){const b=r[g];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:m,unshift:p,finish:S,sort:v}}function e2(){let r=new WeakMap;function t(s,l){const c=r.get(s);let h;return c===void 0?(h=new Fv,r.set(s,[h])):l>=c.length?(h=new Fv,c.push(h)):h=c[l],h}function i(){r=new WeakMap}return{get:t,dispose:i}}function n2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new W,color:new Ce};break;case"SpotLight":i={position:new W,direction:new W,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new W,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new W,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new W,halfWidth:new W,halfHeight:new W};break}return r[t.id]=i,i}}}function i2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let a2=0;function s2(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function r2(r){const t=new n2,i=i2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new W);const l=new W,c=new nn,h=new nn;function d(p){let v=0,S=0,g=0;for(let I=0;I<9;I++)s.probe[I].set(0,0,0);let M=0,b=0,R=0,y=0,x=0,w=0,N=0,U=0,V=0,P=0,B=0;p.sort(s2);for(let I=0,K=p.length;I<K;I++){const G=p[I],$=G.color,ft=G.intensity,gt=G.distance;let Y=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===er?Y=G.shadow.map.texture:Y=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)v+=$.r*ft,S+=$.g*ft,g+=$.b*ft;else if(G.isLightProbe){for(let L=0;L<9;L++)s.probe[L].addScaledVector(G.sh.coefficients[L],ft);B++}else if(G.isDirectionalLight){const L=t.get(G);if(L.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const z=G.shadow,nt=i.get(G);nt.shadowIntensity=z.intensity,nt.shadowBias=z.bias,nt.shadowNormalBias=z.normalBias,nt.shadowRadius=z.radius,nt.shadowMapSize=z.mapSize,s.directionalShadow[M]=nt,s.directionalShadowMap[M]=Y,s.directionalShadowMatrix[M]=G.shadow.matrix,w++}s.directional[M]=L,M++}else if(G.isSpotLight){const L=t.get(G);L.position.setFromMatrixPosition(G.matrixWorld),L.color.copy($).multiplyScalar(ft),L.distance=gt,L.coneCos=Math.cos(G.angle),L.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),L.decay=G.decay,s.spot[R]=L;const z=G.shadow;if(G.map&&(s.spotLightMap[V]=G.map,V++,z.updateMatrices(G),G.castShadow&&P++),s.spotLightMatrix[R]=z.matrix,G.castShadow){const nt=i.get(G);nt.shadowIntensity=z.intensity,nt.shadowBias=z.bias,nt.shadowNormalBias=z.normalBias,nt.shadowRadius=z.radius,nt.shadowMapSize=z.mapSize,s.spotShadow[R]=nt,s.spotShadowMap[R]=Y,U++}R++}else if(G.isRectAreaLight){const L=t.get(G);L.color.copy($).multiplyScalar(ft),L.halfWidth.set(G.width*.5,0,0),L.halfHeight.set(0,G.height*.5,0),s.rectArea[y]=L,y++}else if(G.isPointLight){const L=t.get(G);if(L.color.copy(G.color).multiplyScalar(G.intensity),L.distance=G.distance,L.decay=G.decay,G.castShadow){const z=G.shadow,nt=i.get(G);nt.shadowIntensity=z.intensity,nt.shadowBias=z.bias,nt.shadowNormalBias=z.normalBias,nt.shadowRadius=z.radius,nt.shadowMapSize=z.mapSize,nt.shadowCameraNear=z.camera.near,nt.shadowCameraFar=z.camera.far,s.pointShadow[b]=nt,s.pointShadowMap[b]=Y,s.pointShadowMatrix[b]=G.shadow.matrix,N++}s.point[b]=L,b++}else if(G.isHemisphereLight){const L=t.get(G);L.skyColor.copy(G.color).multiplyScalar(ft),L.groundColor.copy(G.groundColor).multiplyScalar(ft),s.hemi[x]=L,x++}}y>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Yt.LTC_FLOAT_1,s.rectAreaLTC2=Yt.LTC_FLOAT_2):(s.rectAreaLTC1=Yt.LTC_HALF_1,s.rectAreaLTC2=Yt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=S,s.ambient[2]=g;const T=s.hash;(T.directionalLength!==M||T.pointLength!==b||T.spotLength!==R||T.rectAreaLength!==y||T.hemiLength!==x||T.numDirectionalShadows!==w||T.numPointShadows!==N||T.numSpotShadows!==U||T.numSpotMaps!==V||T.numLightProbes!==B)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=y,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=U+V-P,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=B,T.directionalLength=M,T.pointLength=b,T.spotLength=R,T.rectAreaLength=y,T.hemiLength=x,T.numDirectionalShadows=w,T.numPointShadows=N,T.numSpotShadows=U,T.numSpotMaps=V,T.numLightProbes=B,s.version=a2++)}function m(p,v){let S=0,g=0,M=0,b=0,R=0;const y=v.matrixWorldInverse;for(let x=0,w=p.length;x<w;x++){const N=p[x];if(N.isDirectionalLight){const U=s.directional[S];U.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(y),S++}else if(N.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(y),M++}else if(N.isRectAreaLight){const U=s.rectArea[b];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(y),h.identity(),c.copy(N.matrixWorld),c.premultiply(y),h.extractRotation(c),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),b++}else if(N.isPointLight){const U=s.point[g];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(y),g++}else if(N.isHemisphereLight){const U=s.hemi[R];U.direction.setFromMatrixPosition(N.matrixWorld),U.direction.transformDirection(y),R++}}}return{setup:d,setupView:m,state:s}}function Gv(r){const t=new r2(r),i=[],s=[],l=[];function c(g){S.camera=g,i.length=0,s.length=0,l.length=0}function h(g){i.push(g)}function d(g){s.push(g)}function m(g){l.push(g)}function p(){t.setup(i)}function v(g){t.setupView(i,g)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:S,setupLights:p,setupLightsView:v,pushLight:h,pushShadow:d,pushLightProbeGrid:m}}function o2(r){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new Gv(r),t.set(l,[d])):c>=h.length?(d=new Gv(r),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const l2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],f2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Hv=new nn,pl=new W,yd=new W;function h2(r,t,i){let s=new Lp;const l=new xe,c=new xe,h=new bn,d=new y1,m=new M1,p={},v=i.maxTextureSize,S={[Ts]:ri,[ri]:Ts,[pi]:pi},g=new ma({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:l2,fragmentShader:c2}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const b=new pn;b.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new vn(b,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let x=this.type;this.render=function(P,B,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||P.length===0)return;this.type===Vy&&(oe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=cu);const I=r.getRenderTarget(),K=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),$=r.state;$.setBlending(Ga),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const ft=x!==this.type;ft&&B.traverse(function(gt){gt.material&&(Array.isArray(gt.material)?gt.material.forEach(Y=>Y.needsUpdate=!0):gt.material.needsUpdate=!0)});for(let gt=0,Y=P.length;gt<Y;gt++){const L=P[gt],z=L.shadow;if(z===void 0){oe("WebGLShadowMap:",L,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;l.copy(z.mapSize);const nt=z.getFrameExtents();l.multiply(nt),c.copy(z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/nt.x),l.x=c.x*nt.x,z.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/nt.y),l.y=c.y*nt.y,z.mapSize.y=c.y));const vt=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=vt,z.map===null||ft===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ml){if(L.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new da(l.x,l.y,{format:er,type:ka,minFilter:ei,magFilter:ei,generateMipmaps:!1}),z.map.texture.name=L.name+".shadowMap",z.map.depthTexture=new lo(l.x,l.y,Ji),z.map.depthTexture.name=L.name+".shadowMapDepth",z.map.depthTexture.format=Xa,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=jn,z.map.depthTexture.magFilter=jn}else L.isPointLight?(z.map=new yx(l.x),z.map.depthTexture=new u1(l.x,pa)):(z.map=new da(l.x,l.y),z.map.depthTexture=new lo(l.x,l.y,pa)),z.map.depthTexture.name=L.name+".shadowMap",z.map.depthTexture.format=Xa,this.type===cu?(z.map.depthTexture.compareFunction=vt?Cp:Rp,z.map.depthTexture.minFilter=ei,z.map.depthTexture.magFilter=ei):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=jn,z.map.depthTexture.magFilter=jn);z.camera.updateProjectionMatrix()}const Tt=z.map.isWebGLCubeRenderTarget?6:1;for(let O=0;O<Tt;O++){if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,O),r.clear();else{O===0&&(r.setRenderTarget(z.map),r.clear());const Q=z.getViewport(O);h.set(c.x*Q.x,c.y*Q.y,c.x*Q.z,c.y*Q.w),$.viewport(h)}if(L.isPointLight){const Q=z.camera,Mt=z.matrix,Nt=L.distance||Q.far;Nt!==Q.far&&(Q.far=Nt,Q.updateProjectionMatrix()),pl.setFromMatrixPosition(L.matrixWorld),Q.position.copy(pl),yd.copy(Q.position),yd.add(u2[O]),Q.up.copy(f2[O]),Q.lookAt(yd),Q.updateMatrixWorld(),Mt.makeTranslation(-pl.x,-pl.y,-pl.z),Hv.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Hv,Q.coordinateSystem,Q.reversedDepth)}else z.updateMatrices(L);s=z.getFrustum(),U(B,T,z.camera,L,this.type)}z.isPointLightShadow!==!0&&this.type===ml&&w(z,T),z.needsUpdate=!1}x=this.type,y.needsUpdate=!1,r.setRenderTarget(I,K,G)};function w(P,B){const T=t.update(R);g.defines.VSM_SAMPLES!==P.blurSamples&&(g.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new da(l.x,l.y,{format:er,type:ka})),g.uniforms.shadow_pass.value=P.map.depthTexture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(B,null,T,g,R,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(B,null,T,M,R,null)}function N(P,B,T,I){let K=null;const G=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)K=G;else if(K=T.isPointLight===!0?m:d,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const $=K.uuid,ft=B.uuid;let gt=p[$];gt===void 0&&(gt={},p[$]=gt);let Y=gt[ft];Y===void 0&&(Y=K.clone(),gt[ft]=Y,B.addEventListener("dispose",V)),K=Y}if(K.visible=B.visible,K.wireframe=B.wireframe,I===ml?K.side=B.shadowSide!==null?B.shadowSide:B.side:K.side=B.shadowSide!==null?B.shadowSide:S[B.side],K.alphaMap=B.alphaMap,K.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,K.map=B.map,K.clipShadows=B.clipShadows,K.clippingPlanes=B.clippingPlanes,K.clipIntersection=B.clipIntersection,K.displacementMap=B.displacementMap,K.displacementScale=B.displacementScale,K.displacementBias=B.displacementBias,K.wireframeLinewidth=B.wireframeLinewidth,K.linewidth=B.linewidth,T.isPointLight===!0&&K.isMeshDistanceMaterial===!0){const $=r.properties.get(K);$.light=T}return K}function U(P,B,T,I,K){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&K===ml)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);const ft=t.update(P),gt=P.material;if(Array.isArray(gt)){const Y=ft.groups;for(let L=0,z=Y.length;L<z;L++){const nt=Y[L],vt=gt[nt.materialIndex];if(vt&&vt.visible){const Tt=N(P,vt,I,K);P.onBeforeShadow(r,P,B,T,ft,Tt,nt),r.renderBufferDirect(T,null,ft,Tt,P,nt),P.onAfterShadow(r,P,B,T,ft,Tt,nt)}}}else if(gt.visible){const Y=N(P,gt,I,K);P.onBeforeShadow(r,P,B,T,ft,Y,null),r.renderBufferDirect(T,null,ft,Y,P,null),P.onAfterShadow(r,P,B,T,ft,Y,null)}}const $=P.children;for(let ft=0,gt=$.length;ft<gt;ft++)U($[ft],B,T,I,K)}function V(P){P.target.removeEventListener("dispose",V);for(const T in p){const I=p[T],K=P.target.uuid;K in I&&(I[K].dispose(),delete I[K])}}}function d2(r,t){function i(){let H=!1;const Ct=new bn;let dt=null;const Xt=new bn(0,0,0,0);return{setMask:function(Bt){dt!==Bt&&!H&&(r.colorMask(Bt,Bt,Bt,Bt),dt=Bt)},setLocked:function(Bt){H=Bt},setClear:function(Bt,Et,Qt,ce,cn){cn===!0&&(Bt*=ce,Et*=ce,Qt*=ce),Ct.set(Bt,Et,Qt,ce),Xt.equals(Ct)===!1&&(r.clearColor(Bt,Et,Qt,ce),Xt.copy(Ct))},reset:function(){H=!1,dt=null,Xt.set(-1,0,0,0)}}}function s(){let H=!1,Ct=!1,dt=null,Xt=null,Bt=null;return{setReversed:function(Et){if(Ct!==Et){const Qt=t.get("EXT_clip_control");Et?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Ct=Et;const ce=Bt;Bt=null,this.setClear(ce)}},getReversed:function(){return Ct},setTest:function(Et){Et?Rt(r.DEPTH_TEST):qt(r.DEPTH_TEST)},setMask:function(Et){dt!==Et&&!H&&(r.depthMask(Et),dt=Et)},setFunc:function(Et){if(Ct&&(Et=yM[Et]),Xt!==Et){switch(Et){case bd:r.depthFunc(r.NEVER);break;case Td:r.depthFunc(r.ALWAYS);break;case Ad:r.depthFunc(r.LESS);break;case ro:r.depthFunc(r.LEQUAL);break;case Rd:r.depthFunc(r.EQUAL);break;case Cd:r.depthFunc(r.GEQUAL);break;case wd:r.depthFunc(r.GREATER);break;case Dd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Xt=Et}},setLocked:function(Et){H=Et},setClear:function(Et){Bt!==Et&&(Bt=Et,Ct&&(Et=1-Et),r.clearDepth(Et))},reset:function(){H=!1,dt=null,Xt=null,Bt=null,Ct=!1}}}function l(){let H=!1,Ct=null,dt=null,Xt=null,Bt=null,Et=null,Qt=null,ce=null,cn=null;return{setTest:function(Pe){H||(Pe?Rt(r.STENCIL_TEST):qt(r.STENCIL_TEST))},setMask:function(Pe){Ct!==Pe&&!H&&(r.stencilMask(Pe),Ct=Pe)},setFunc:function(Pe,Vt,Zn){(dt!==Pe||Xt!==Vt||Bt!==Zn)&&(r.stencilFunc(Pe,Vt,Zn),dt=Pe,Xt=Vt,Bt=Zn)},setOp:function(Pe,Vt,Zn){(Et!==Pe||Qt!==Vt||ce!==Zn)&&(r.stencilOp(Pe,Vt,Zn),Et=Pe,Qt=Vt,ce=Zn)},setLocked:function(Pe){H=Pe},setClear:function(Pe){cn!==Pe&&(r.clearStencil(Pe),cn=Pe)},reset:function(){H=!1,Ct=null,dt=null,Xt=null,Bt=null,Et=null,Qt=null,ce=null,cn=null}}}const c=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let v={},S={},g={},M=new WeakMap,b=[],R=null,y=!1,x=null,w=null,N=null,U=null,V=null,P=null,B=null,T=new Ce(0,0,0),I=0,K=!1,G=null,$=null,ft=null,gt=null,Y=null;const L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,nt=0;const vt=r.getParameter(r.VERSION);vt.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(vt)[1]),z=nt>=1):vt.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(vt)[1]),z=nt>=2);let Tt=null,O={};const Q=r.getParameter(r.SCISSOR_BOX),Mt=r.getParameter(r.VIEWPORT),Nt=new bn().fromArray(Q),Ot=new bn().fromArray(Mt);function ot(H,Ct,dt,Xt){const Bt=new Uint8Array(4),Et=r.createTexture();r.bindTexture(H,Et),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Qt=0;Qt<dt;Qt++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(Ct,0,r.RGBA,1,1,Xt,0,r.RGBA,r.UNSIGNED_BYTE,Bt):r.texImage2D(Ct+Qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Bt);return Et}const bt={};bt[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),bt[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),bt[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Rt(r.DEPTH_TEST),h.setFunc(ro),ln(!1),We(w_),Rt(r.CULL_FACE),He(Ga);function Rt(H){v[H]!==!0&&(r.enable(H),v[H]=!0)}function qt(H){v[H]!==!1&&(r.disable(H),v[H]=!1)}function re(H,Ct){return g[H]!==Ct?(r.bindFramebuffer(H,Ct),g[H]=Ct,H===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=Ct),H===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=Ct),!0):!1}function ie(H,Ct){let dt=b,Xt=!1;if(H){dt=M.get(Ct),dt===void 0&&(dt=[],M.set(Ct,dt));const Bt=H.textures;if(dt.length!==Bt.length||dt[0]!==r.COLOR_ATTACHMENT0){for(let Et=0,Qt=Bt.length;Et<Qt;Et++)dt[Et]=r.COLOR_ATTACHMENT0+Et;dt.length=Bt.length,Xt=!0}}else dt[0]!==r.BACK&&(dt[0]=r.BACK,Xt=!0);Xt&&r.drawBuffers(dt)}function Ge(H){return R!==H?(r.useProgram(H),R=H,!0):!1}const me={[Ks]:r.FUNC_ADD,[Xy]:r.FUNC_SUBTRACT,[Wy]:r.FUNC_REVERSE_SUBTRACT};me[qy]=r.MIN,me[Yy]=r.MAX;const Se={[jy]:r.ZERO,[Zy]:r.ONE,[Ky]:r.SRC_COLOR,[Md]:r.SRC_ALPHA,[nM]:r.SRC_ALPHA_SATURATE,[tM]:r.DST_COLOR,[Jy]:r.DST_ALPHA,[Qy]:r.ONE_MINUS_SRC_COLOR,[Ed]:r.ONE_MINUS_SRC_ALPHA,[eM]:r.ONE_MINUS_DST_COLOR,[$y]:r.ONE_MINUS_DST_ALPHA,[iM]:r.CONSTANT_COLOR,[aM]:r.ONE_MINUS_CONSTANT_COLOR,[sM]:r.CONSTANT_ALPHA,[rM]:r.ONE_MINUS_CONSTANT_ALPHA};function He(H,Ct,dt,Xt,Bt,Et,Qt,ce,cn,Pe){if(H===Ga){y===!0&&(qt(r.BLEND),y=!1);return}if(y===!1&&(Rt(r.BLEND),y=!0),H!==ky){if(H!==x||Pe!==K){if((w!==Ks||V!==Ks)&&(r.blendEquation(r.FUNC_ADD),w=Ks,V=Ks),Pe)switch(H){case ao:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zi:r.blendFunc(r.ONE,r.ONE);break;case D_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case N_:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Le("WebGLState: Invalid blending: ",H);break}else switch(H){case ao:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case D_:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case N_:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",H);break}N=null,U=null,P=null,B=null,T.set(0,0,0),I=0,x=H,K=Pe}return}Bt=Bt||Ct,Et=Et||dt,Qt=Qt||Xt,(Ct!==w||Bt!==V)&&(r.blendEquationSeparate(me[Ct],me[Bt]),w=Ct,V=Bt),(dt!==N||Xt!==U||Et!==P||Qt!==B)&&(r.blendFuncSeparate(Se[dt],Se[Xt],Se[Et],Se[Qt]),N=dt,U=Xt,P=Et,B=Qt),(ce.equals(T)===!1||cn!==I)&&(r.blendColor(ce.r,ce.g,ce.b,cn),T.copy(ce),I=cn),x=H,K=!1}function fe(H,Ct){H.side===pi?qt(r.CULL_FACE):Rt(r.CULL_FACE);let dt=H.side===ri;Ct&&(dt=!dt),ln(dt),H.blending===ao&&H.transparent===!1?He(Ga):He(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),c.setMask(H.colorWrite);const Xt=H.stencilWrite;d.setTest(Xt),Xt&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),X(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Rt(r.SAMPLE_ALPHA_TO_COVERAGE):qt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ln(H){G!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),G=H)}function We(H){H!==Gy?(Rt(r.CULL_FACE),H!==$&&(H===w_?r.cullFace(r.BACK):H===Hy?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):qt(r.CULL_FACE),$=H}function Sn(H){H!==ft&&(z&&r.lineWidth(H),ft=H)}function X(H,Ct,dt){H?(Rt(r.POLYGON_OFFSET_FILL),(gt!==Ct||Y!==dt)&&(gt=Ct,Y=dt,h.getReversed()&&(Ct=-Ct),r.polygonOffset(Ct,dt))):qt(r.POLYGON_OFFSET_FILL)}function qe(H){H?Rt(r.SCISSOR_TEST):qt(r.SCISSOR_TEST)}function Ee(H){H===void 0&&(H=r.TEXTURE0+L-1),Tt!==H&&(r.activeTexture(H),Tt=H)}function Ie(H,Ct,dt){dt===void 0&&(Tt===null?dt=r.TEXTURE0+L-1:dt=Tt);let Xt=O[dt];Xt===void 0&&(Xt={type:void 0,texture:void 0},O[dt]=Xt),(Xt.type!==H||Xt.texture!==Ct)&&(Tt!==dt&&(r.activeTexture(dt),Tt=dt),r.bindTexture(H,Ct||bt[H]),Xt.type=H,Xt.texture=Ct)}function Dt(){const H=O[Tt];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ye(){try{r.compressedTexImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function D(){try{r.compressedTexImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function E(){try{r.texSubImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function Z(){try{r.texSubImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function _t(){try{r.compressedTexSubImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function At(){try{r.compressedTexSubImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function Ut(){try{r.texStorage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function zt(){try{r.texStorage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function ut(){try{r.texImage2D(...arguments)}catch(H){Le("WebGLState:",H)}}function ht(){try{r.texImage3D(...arguments)}catch(H){Le("WebGLState:",H)}}function Ft(H){return S[H]!==void 0?S[H]:r.getParameter(H)}function Gt(H,Ct){S[H]!==Ct&&(r.pixelStorei(H,Ct),S[H]=Ct)}function Pt(H){Nt.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),Nt.copy(H))}function Lt(H){Ot.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),Ot.copy(H))}function he(H,Ct){let dt=p.get(Ct);dt===void 0&&(dt=new WeakMap,p.set(Ct,dt));let Xt=dt.get(H);Xt===void 0&&(Xt=r.getUniformBlockIndex(Ct,H.name),dt.set(H,Xt))}function le(H,Ct){const Xt=p.get(Ct).get(H);m.get(Ct)!==Xt&&(r.uniformBlockBinding(Ct,Xt,H.__bindingPointIndex),m.set(Ct,Xt))}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},S={},Tt=null,O={},g={},M=new WeakMap,b=[],R=null,y=!1,x=null,w=null,N=null,U=null,V=null,P=null,B=null,T=new Ce(0,0,0),I=0,K=!1,G=null,$=null,ft=null,gt=null,Y=null,Nt.set(0,0,r.canvas.width,r.canvas.height),Ot.set(0,0,r.canvas.width,r.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:Rt,disable:qt,bindFramebuffer:re,drawBuffers:ie,useProgram:Ge,setBlending:He,setMaterial:fe,setFlipSided:ln,setCullFace:We,setLineWidth:Sn,setPolygonOffset:X,setScissorTest:qe,activeTexture:Ee,bindTexture:Ie,unbindTexture:Dt,compressedTexImage2D:Ye,compressedTexImage3D:D,texImage2D:ut,texImage3D:ht,pixelStorei:Gt,getParameter:Ft,updateUBOMapping:he,uniformBlockBinding:le,texStorage2D:Ut,texStorage3D:zt,texSubImage2D:E,texSubImage3D:Z,compressedTexSubImage2D:_t,compressedTexSubImage3D:At,scissor:Pt,viewport:Lt,reset:ye}}function p2(r,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new xe,v=new WeakMap,S=new Set;let g;const M=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(D,E){return b?new OffscreenCanvas(D,E):Su("canvas")}function y(D,E,Z){let _t=1;const At=Ye(D);if((At.width>Z||At.height>Z)&&(_t=Z/Math.max(At.width,At.height)),_t<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ut=Math.floor(_t*At.width),zt=Math.floor(_t*At.height);g===void 0&&(g=R(Ut,zt));const ut=E?R(Ut,zt):g;return ut.width=Ut,ut.height=zt,ut.getContext("2d").drawImage(D,0,0,Ut,zt),oe("WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+Ut+"x"+zt+")."),ut}else return"data"in D&&oe("WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),D;return D}function x(D){return D.generateMipmaps}function w(D){r.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function U(D,E,Z,_t,At,Ut=!1){if(D!==null){if(r[D]!==void 0)return r[D];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let zt;_t&&(zt=t.get("EXT_texture_norm16"),zt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=E;if(E===r.RED&&(Z===r.FLOAT&&(ut=r.R32F),Z===r.HALF_FLOAT&&(ut=r.R16F),Z===r.UNSIGNED_BYTE&&(ut=r.R8),Z===r.UNSIGNED_SHORT&&zt&&(ut=zt.R16_EXT),Z===r.SHORT&&zt&&(ut=zt.R16_SNORM_EXT)),E===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ut=r.R8UI),Z===r.UNSIGNED_SHORT&&(ut=r.R16UI),Z===r.UNSIGNED_INT&&(ut=r.R32UI),Z===r.BYTE&&(ut=r.R8I),Z===r.SHORT&&(ut=r.R16I),Z===r.INT&&(ut=r.R32I)),E===r.RG&&(Z===r.FLOAT&&(ut=r.RG32F),Z===r.HALF_FLOAT&&(ut=r.RG16F),Z===r.UNSIGNED_BYTE&&(ut=r.RG8),Z===r.UNSIGNED_SHORT&&zt&&(ut=zt.RG16_EXT),Z===r.SHORT&&zt&&(ut=zt.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ut=r.RG8UI),Z===r.UNSIGNED_SHORT&&(ut=r.RG16UI),Z===r.UNSIGNED_INT&&(ut=r.RG32UI),Z===r.BYTE&&(ut=r.RG8I),Z===r.SHORT&&(ut=r.RG16I),Z===r.INT&&(ut=r.RG32I)),E===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ut=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(ut=r.RGB16UI),Z===r.UNSIGNED_INT&&(ut=r.RGB32UI),Z===r.BYTE&&(ut=r.RGB8I),Z===r.SHORT&&(ut=r.RGB16I),Z===r.INT&&(ut=r.RGB32I)),E===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ut=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(ut=r.RGBA16UI),Z===r.UNSIGNED_INT&&(ut=r.RGBA32UI),Z===r.BYTE&&(ut=r.RGBA8I),Z===r.SHORT&&(ut=r.RGBA16I),Z===r.INT&&(ut=r.RGBA32I)),E===r.RGB&&(Z===r.UNSIGNED_SHORT&&zt&&(ut=zt.RGB16_EXT),Z===r.SHORT&&zt&&(ut=zt.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(ut=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(ut=r.R11F_G11F_B10F)),E===r.RGBA){const ht=Ut?xu:Oe.getTransfer(At);Z===r.FLOAT&&(ut=r.RGBA32F),Z===r.HALF_FLOAT&&(ut=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(ut=ht===tn?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&zt&&(ut=zt.RGBA16_EXT),Z===r.SHORT&&zt&&(ut=zt.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(ut=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(ut=r.RGB5_A1)}return(ut===r.R16F||ut===r.R32F||ut===r.RG16F||ut===r.RG32F||ut===r.RGBA16F||ut===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function V(D,E){let Z;return D?E===null||E===pa||E===Sl?Z=r.DEPTH24_STENCIL8:E===Ji?Z=r.DEPTH32F_STENCIL8:E===xl&&(Z=r.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pa||E===Sl?Z=r.DEPTH_COMPONENT24:E===Ji?Z=r.DEPTH_COMPONENT32F:E===xl&&(Z=r.DEPTH_COMPONENT16),Z}function P(D,E){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==jn&&D.minFilter!==ei?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function B(D){const E=D.target;E.removeEventListener("dispose",B),I(E),E.isVideoTexture&&v.delete(E),E.isHTMLTexture&&S.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),G(E)}function I(D){const E=s.get(D);if(E.__webglInit===void 0)return;const Z=D.source,_t=M.get(Z);if(_t){const At=_t[E.__cacheKey];At.usedTimes--,At.usedTimes===0&&K(D),Object.keys(_t).length===0&&M.delete(Z)}s.remove(D)}function K(D){const E=s.get(D);r.deleteTexture(E.__webglTexture);const Z=D.source,_t=M.get(Z);delete _t[E.__cacheKey],h.memory.textures--}function G(D){const E=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let At=0;At<E.__webglFramebuffer[_t].length;At++)r.deleteFramebuffer(E.__webglFramebuffer[_t][At]);else r.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)r.deleteFramebuffer(E.__webglFramebuffer[_t]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Z=D.textures;for(let _t=0,At=Z.length;_t<At;_t++){const Ut=s.get(Z[_t]);Ut.__webglTexture&&(r.deleteTexture(Ut.__webglTexture),h.memory.textures--),s.remove(Z[_t])}s.remove(D)}let $=0;function ft(){$=0}function gt(){return $}function Y(D){$=D}function L(){const D=$;return D>=l.maxTextures&&oe("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+l.maxTextures),$+=1,D}function z(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function nt(D,E){const Z=s.get(D);if(D.isVideoTexture&&Ie(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){const _t=D.image;if(_t===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(Z,D,E);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+E)}function vt(D,E){const Z=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){qt(Z,D,E);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+E)}function Tt(D,E){const Z=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){qt(Z,D,E);return}i.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+E)}function O(D,E){const Z=s.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&Z.__version!==D.version){re(Z,D,E);return}i.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+E)}const Q={[mu]:r.REPEAT,[ua]:r.CLAMP_TO_EDGE,[Nd]:r.MIRRORED_REPEAT},Mt={[jn]:r.NEAREST,[cM]:r.NEAREST_MIPMAP_NEAREST,[Uc]:r.NEAREST_MIPMAP_LINEAR,[ei]:r.LINEAR,[kh]:r.LINEAR_MIPMAP_NEAREST,[Js]:r.LINEAR_MIPMAP_LINEAR},Nt={[hM]:r.NEVER,[_M]:r.ALWAYS,[dM]:r.LESS,[Rp]:r.LEQUAL,[pM]:r.EQUAL,[Cp]:r.GEQUAL,[mM]:r.GREATER,[gM]:r.NOTEQUAL};function Ot(D,E){if(E.type===Ji&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ei||E.magFilter===kh||E.magFilter===Uc||E.magFilter===Js||E.minFilter===ei||E.minFilter===kh||E.minFilter===Uc||E.minFilter===Js)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,Q[E.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Q[E.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Q[E.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,Mt[E.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,Mt[E.minFilter]),E.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jn||E.minFilter!==Uc&&E.minFilter!==Js||E.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function ot(D,E){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",B));const _t=E.source;let At=M.get(_t);At===void 0&&(At={},M.set(_t,At));const Ut=z(E);if(Ut!==D.__cacheKey){At[Ut]===void 0&&(At[Ut]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,Z=!0),At[Ut].usedTimes++;const zt=At[D.__cacheKey];zt!==void 0&&(At[D.__cacheKey].usedTimes--,zt.usedTimes===0&&K(E)),D.__cacheKey=Ut,D.__webglTexture=At[Ut].texture}return Z}function bt(D,E,Z){return Math.floor(Math.floor(D/Z)/E)}function Rt(D,E,Z,_t){const Ut=D.updateRanges;if(Ut.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,Z,_t,E.data);else{Ut.sort((Gt,Pt)=>Gt.start-Pt.start);let zt=0;for(let Gt=1;Gt<Ut.length;Gt++){const Pt=Ut[zt],Lt=Ut[Gt],he=Pt.start+Pt.count,le=bt(Lt.start,E.width,4),ye=bt(Pt.start,E.width,4);Lt.start<=he+1&&le===ye&&bt(Lt.start+Lt.count-1,E.width,4)===le?Pt.count=Math.max(Pt.count,Lt.start+Lt.count-Pt.start):(++zt,Ut[zt]=Lt)}Ut.length=zt+1;const ut=i.getParameter(r.UNPACK_ROW_LENGTH),ht=i.getParameter(r.UNPACK_SKIP_PIXELS),Ft=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let Gt=0,Pt=Ut.length;Gt<Pt;Gt++){const Lt=Ut[Gt],he=Math.floor(Lt.start/4),le=Math.ceil(Lt.count/4),ye=he%E.width,H=Math.floor(he/E.width),Ct=le,dt=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(r.UNPACK_SKIP_ROWS,H),i.texSubImage2D(r.TEXTURE_2D,0,ye,H,Ct,dt,Z,_t,E.data)}D.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,ut),i.pixelStorei(r.UNPACK_SKIP_PIXELS,ht),i.pixelStorei(r.UNPACK_SKIP_ROWS,Ft)}}function qt(D,E,Z){let _t=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=r.TEXTURE_3D);const At=ot(D,E),Ut=E.source;i.bindTexture(_t,D.__webglTexture,r.TEXTURE0+Z);const zt=s.get(Ut);if(Ut.version!==zt.__version||At===!0){if(i.activeTexture(r.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const dt=Oe.getPrimaries(Oe.workingColorSpace),Xt=E.colorSpace===Es?null:Oe.getPrimaries(E.colorSpace),Bt=E.colorSpace===Es||dt===Xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}i.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let ht=y(E.image,!1,l.maxTextureSize);ht=Dt(E,ht);const Ft=c.convert(E.format,E.colorSpace),Gt=c.convert(E.type);let Pt=U(E.internalFormat,Ft,Gt,E.normalized,E.colorSpace,E.isVideoTexture);Ot(_t,E);let Lt;const he=E.mipmaps,le=E.isVideoTexture!==!0,ye=zt.__version===void 0||At===!0,H=Ut.dataReady,Ct=P(E,ht);if(E.isDepthTexture)Pt=V(E.format===$s,E.type),ye&&(le?i.texStorage2D(r.TEXTURE_2D,1,Pt,ht.width,ht.height):i.texImage2D(r.TEXTURE_2D,0,Pt,ht.width,ht.height,0,Ft,Gt,null));else if(E.isDataTexture)if(he.length>0){le&&ye&&i.texStorage2D(r.TEXTURE_2D,Ct,Pt,he[0].width,he[0].height);for(let dt=0,Xt=he.length;dt<Xt;dt++)Lt=he[dt],le?H&&i.texSubImage2D(r.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Ft,Gt,Lt.data):i.texImage2D(r.TEXTURE_2D,dt,Pt,Lt.width,Lt.height,0,Ft,Gt,Lt.data);E.generateMipmaps=!1}else le?(ye&&i.texStorage2D(r.TEXTURE_2D,Ct,Pt,ht.width,ht.height),H&&Rt(E,ht,Ft,Gt)):i.texImage2D(r.TEXTURE_2D,0,Pt,ht.width,ht.height,0,Ft,Gt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&ye&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ct,Pt,he[0].width,he[0].height,ht.depth);for(let dt=0,Xt=he.length;dt<Xt;dt++)if(Lt=he[dt],E.format!==$i)if(Ft!==null)if(le){if(H)if(E.layerUpdates.size>0){const Bt=vv(Lt.width,Lt.height,E.format,E.type);for(const Et of E.layerUpdates){const Qt=Lt.data.subarray(Et*Bt/Lt.data.BYTES_PER_ELEMENT,(Et+1)*Bt/Lt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,dt,0,0,Et,Lt.width,Lt.height,1,Ft,Qt)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,ht.depth,Ft,Lt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,dt,Pt,Lt.width,Lt.height,ht.depth,0,Lt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?H&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,ht.depth,Ft,Gt,Lt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,dt,Pt,Lt.width,Lt.height,ht.depth,0,Ft,Gt,Lt.data)}else{le&&ye&&i.texStorage2D(r.TEXTURE_2D,Ct,Pt,he[0].width,he[0].height);for(let dt=0,Xt=he.length;dt<Xt;dt++)Lt=he[dt],E.format!==$i?Ft!==null?le?H&&i.compressedTexSubImage2D(r.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Ft,Lt.data):i.compressedTexImage2D(r.TEXTURE_2D,dt,Pt,Lt.width,Lt.height,0,Lt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?H&&i.texSubImage2D(r.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Ft,Gt,Lt.data):i.texImage2D(r.TEXTURE_2D,dt,Pt,Lt.width,Lt.height,0,Ft,Gt,Lt.data)}else if(E.isDataArrayTexture)if(le){if(ye&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ct,Pt,ht.width,ht.height,ht.depth),H)if(E.layerUpdates.size>0){const dt=vv(ht.width,ht.height,E.format,E.type);for(const Xt of E.layerUpdates){const Bt=ht.data.subarray(Xt*dt/ht.data.BYTES_PER_ELEMENT,(Xt+1)*dt/ht.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Xt,ht.width,ht.height,1,Ft,Gt,Bt)}E.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ft,Gt,ht.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,ht.width,ht.height,ht.depth,0,Ft,Gt,ht.data);else if(E.isData3DTexture)le?(ye&&i.texStorage3D(r.TEXTURE_3D,Ct,Pt,ht.width,ht.height,ht.depth),H&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ft,Gt,ht.data)):i.texImage3D(r.TEXTURE_3D,0,Pt,ht.width,ht.height,ht.depth,0,Ft,Gt,ht.data);else if(E.isFramebufferTexture){if(ye)if(le)i.texStorage2D(r.TEXTURE_2D,Ct,Pt,ht.width,ht.height);else{let dt=ht.width,Xt=ht.height;for(let Bt=0;Bt<Ct;Bt++)i.texImage2D(r.TEXTURE_2D,Bt,Pt,dt,Xt,0,Ft,Gt,null),dt>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in r){const dt=r.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),ht.parentNode!==dt){dt.appendChild(ht),S.add(E),dt.onpaint=ce=>{const cn=ce.changedElements;for(const Pe of S)cn.includes(Pe.image)&&(Pe.needsUpdate=!0)},dt.requestPaint();return}const Xt=0,Bt=r.RGBA,Et=r.RGBA,Qt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,Xt,Bt,Et,Qt,ht),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(he.length>0){if(le&&ye){const dt=Ye(he[0]);i.texStorage2D(r.TEXTURE_2D,Ct,Pt,dt.width,dt.height)}for(let dt=0,Xt=he.length;dt<Xt;dt++)Lt=he[dt],le?H&&i.texSubImage2D(r.TEXTURE_2D,dt,0,0,Ft,Gt,Lt):i.texImage2D(r.TEXTURE_2D,dt,Pt,Ft,Gt,Lt);E.generateMipmaps=!1}else if(le){if(ye){const dt=Ye(ht);i.texStorage2D(r.TEXTURE_2D,Ct,Pt,dt.width,dt.height)}H&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ft,Gt,ht)}else i.texImage2D(r.TEXTURE_2D,0,Pt,Ft,Gt,ht);x(E)&&w(_t),zt.__version=Ut.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function re(D,E,Z){if(E.image.length!==6)return;const _t=ot(D,E),At=E.source;i.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+Z);const Ut=s.get(At);if(At.version!==Ut.__version||_t===!0){i.activeTexture(r.TEXTURE0+Z);const zt=Oe.getPrimaries(Oe.workingColorSpace),ut=E.colorSpace===Es?null:Oe.getPrimaries(E.colorSpace),ht=E.colorSpace===Es||zt===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Ft=E.isCompressedTexture||E.image[0].isCompressedTexture,Gt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let Et=0;Et<6;Et++)!Ft&&!Gt?Pt[Et]=y(E.image[Et],!0,l.maxCubemapSize):Pt[Et]=Gt?E.image[Et].image:E.image[Et],Pt[Et]=Dt(E,Pt[Et]);const Lt=Pt[0],he=c.convert(E.format,E.colorSpace),le=c.convert(E.type),ye=U(E.internalFormat,he,le,E.normalized,E.colorSpace),H=E.isVideoTexture!==!0,Ct=Ut.__version===void 0||_t===!0,dt=At.dataReady;let Xt=P(E,Lt);Ot(r.TEXTURE_CUBE_MAP,E);let Bt;if(Ft){H&&Ct&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Xt,ye,Lt.width,Lt.height);for(let Et=0;Et<6;Et++){Bt=Pt[Et].mipmaps;for(let Qt=0;Qt<Bt.length;Qt++){const ce=Bt[Qt];E.format!==$i?he!==null?H?dt&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt,0,0,ce.width,ce.height,he,ce.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt,ye,ce.width,ce.height,0,ce.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt,0,0,ce.width,ce.height,he,le,ce.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt,ye,ce.width,ce.height,0,he,le,ce.data)}}}else{if(Bt=E.mipmaps,H&&Ct){Bt.length>0&&Xt++;const Et=Ye(Pt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Xt,ye,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Gt){H?dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Pt[Et].width,Pt[Et].height,he,le,Pt[Et].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ye,Pt[Et].width,Pt[Et].height,0,he,le,Pt[Et].data);for(let Qt=0;Qt<Bt.length;Qt++){const cn=Bt[Qt].image[Et].image;H?dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt+1,0,0,cn.width,cn.height,he,le,cn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt+1,ye,cn.width,cn.height,0,he,le,cn.data)}}else{H?dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,he,le,Pt[Et]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ye,he,le,Pt[Et]);for(let Qt=0;Qt<Bt.length;Qt++){const ce=Bt[Qt];H?dt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt+1,0,0,he,le,ce.image[Et]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Qt+1,ye,he,le,ce.image[Et])}}}x(E)&&w(r.TEXTURE_CUBE_MAP),Ut.__version=At.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ie(D,E,Z,_t,At,Ut){const zt=c.convert(Z.format,Z.colorSpace),ut=c.convert(Z.type),ht=U(Z.internalFormat,zt,ut,Z.normalized,Z.colorSpace),Ft=s.get(E),Gt=s.get(Z);if(Gt.__renderTarget=E,!Ft.__hasExternalTextures){const Pt=Math.max(1,E.width>>Ut),Lt=Math.max(1,E.height>>Ut);At===r.TEXTURE_3D||At===r.TEXTURE_2D_ARRAY?i.texImage3D(At,Ut,ht,Pt,Lt,E.depth,0,zt,ut,null):i.texImage2D(At,Ut,ht,Pt,Lt,0,zt,ut,null)}i.bindFramebuffer(r.FRAMEBUFFER,D),Ee(E)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_t,At,Gt.__webglTexture,0,qe(E)):(At===r.TEXTURE_2D||At>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,_t,At,Gt.__webglTexture,Ut),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Ge(D,E,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,D),E.depthBuffer){const _t=E.depthTexture,At=_t&&_t.isDepthTexture?_t.type:null,Ut=V(E.stencilBuffer,At),zt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ee(E)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe(E),Ut,E.width,E.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe(E),Ut,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Ut,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,zt,r.RENDERBUFFER,D)}else{const _t=E.textures;for(let At=0;At<_t.length;At++){const Ut=_t[At],zt=c.convert(Ut.format,Ut.colorSpace),ut=c.convert(Ut.type),ht=U(Ut.internalFormat,zt,ut,Ut.normalized,Ut.colorSpace);Ee(E)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe(E),ht,E.width,E.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe(E),ht,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ht,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function me(D,E,Z){const _t=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const At=s.get(E.depthTexture);if(At.__renderTarget=E,(!At.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),_t){if(At.__webglInit===void 0&&(At.__webglInit=!0,E.depthTexture.addEventListener("dispose",B)),At.__webglTexture===void 0){At.__webglTexture=r.createTexture(),i.bindTexture(r.TEXTURE_CUBE_MAP,At.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,E.depthTexture);const Ft=c.convert(E.depthTexture.format),Gt=c.convert(E.depthTexture.type);let Pt;E.depthTexture.format===Xa?Pt=r.DEPTH_COMPONENT24:E.depthTexture.format===$s&&(Pt=r.DEPTH24_STENCIL8);for(let Lt=0;Lt<6;Lt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Pt,E.width,E.height,0,Ft,Gt,null)}}else nt(E.depthTexture,0);const Ut=At.__webglTexture,zt=qe(E),ut=_t?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,ht=E.depthTexture.format===$s?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xa)Ee(E)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,ut,Ut,0,zt):r.framebufferTexture2D(r.FRAMEBUFFER,ht,ut,Ut,0);else if(E.depthTexture.format===$s)Ee(E)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,ut,Ut,0,zt):r.framebufferTexture2D(r.FRAMEBUFFER,ht,ut,Ut,0);else throw new Error("Unknown depthTexture format")}function Se(D){const E=s.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const _t=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){const At=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",At)};_t.addEventListener("dispose",At),E.__depthDisposeCallback=At}E.__boundDepthTexture=_t}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let _t=0;_t<6;_t++)me(E.__webglFramebuffer[_t],D,_t);else{const _t=D.texture.mipmaps;_t&&_t.length>0?me(E.__webglFramebuffer[0],D,0):me(E.__webglFramebuffer,D,0)}else if(Z){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=r.createRenderbuffer(),Ge(E.__webglDepthbuffer[_t],D,!1);else{const At=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=E.__webglDepthbuffer[_t];r.bindRenderbuffer(r.RENDERBUFFER,Ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,Ut)}}else{const _t=D.texture.mipmaps;if(_t&&_t.length>0?i.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Ge(E.__webglDepthbuffer,D,!1);else{const At=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,Ut)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function He(D,E,Z){const _t=s.get(D);E!==void 0&&ie(_t.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&Se(D)}function fe(D){const E=D.texture,Z=s.get(D),_t=s.get(E);D.addEventListener("dispose",T);const At=D.textures,Ut=D.isWebGLCubeRenderTarget===!0,zt=At.length>1;if(zt||(_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture()),_t.__version=E.version,h.memory.textures++),Ut){Z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[ut]=[];for(let ht=0;ht<E.mipmaps.length;ht++)Z.__webglFramebuffer[ut][ht]=r.createFramebuffer()}else Z.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)Z.__webglFramebuffer[ut]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(zt)for(let ut=0,ht=At.length;ut<ht;ut++){const Ft=s.get(At[ut]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=r.createTexture(),h.memory.textures++)}if(D.samples>0&&Ee(D)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ut=0;ut<At.length;ut++){const ht=At[ut];Z.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[ut]);const Ft=c.convert(ht.format,ht.colorSpace),Gt=c.convert(ht.type),Pt=U(ht.internalFormat,Ft,Gt,ht.normalized,ht.colorSpace,D.isXRRenderTarget===!0),Lt=qe(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,Pt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,Z.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),Ge(Z.__webglDepthRenderbuffer,D,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ut){i.bindTexture(r.TEXTURE_CUBE_MAP,_t.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)ie(Z.__webglFramebuffer[ut][ht],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ht);else ie(Z.__webglFramebuffer[ut],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(E)&&w(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(zt){for(let ut=0,ht=At.length;ut<ht;ut++){const Ft=At[ut],Gt=s.get(Ft);let Pt=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pt=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Pt,Gt.__webglTexture),Ot(Pt,Ft),ie(Z.__webglFramebuffer,D,Ft,r.COLOR_ATTACHMENT0+ut,Pt,0),x(Ft)&&w(Pt)}i.unbindTexture()}else{let ut=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(ut,_t.__webglTexture),Ot(ut,E),E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)ie(Z.__webglFramebuffer[ht],D,E,r.COLOR_ATTACHMENT0,ut,ht);else ie(Z.__webglFramebuffer,D,E,r.COLOR_ATTACHMENT0,ut,0);x(E)&&w(ut),i.unbindTexture()}D.depthBuffer&&Se(D)}function ln(D){const E=D.textures;for(let Z=0,_t=E.length;Z<_t;Z++){const At=E[Z];if(x(At)){const Ut=N(D),zt=s.get(At).__webglTexture;i.bindTexture(Ut,zt),w(Ut),i.unbindTexture()}}}const We=[],Sn=[];function X(D){if(D.samples>0){if(Ee(D)===!1){const E=D.textures,Z=D.width,_t=D.height;let At=r.COLOR_BUFFER_BIT;const Ut=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,zt=s.get(D),ut=E.length>1;if(ut)for(let Ft=0;Ft<E.length;Ft++)i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const ht=D.texture.mipmaps;ht&&ht.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<E.length;Ft++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(At|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(At|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const Gt=s.get(E[Ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Gt,0)}r.blitFramebuffer(0,0,Z,_t,0,0,Z,_t,At,r.NEAREST),m===!0&&(We.length=0,Sn.length=0,We.push(r.COLOR_ATTACHMENT0+Ft),D.depthBuffer&&D.resolveDepthBuffer===!1&&(We.push(Ut),Sn.push(Ut),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Sn)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,We))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let Ft=0;Ft<E.length;Ft++){i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const Gt=s.get(E[Ft]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,zt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,Gt,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&m){const E=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function qe(D){return Math.min(l.maxSamples,D.samples)}function Ee(D){const E=s.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(D){const E=h.render.frame;v.get(D)!==E&&(v.set(D,E),D.update())}function Dt(D,E){const Z=D.colorSpace,_t=D.format,At=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==vu&&Z!==Es&&(Oe.getTransfer(Z)===tn?(_t!==$i||At!==Ai)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",Z)),E}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=L,this.resetTextureUnits=ft,this.getTextureUnits=gt,this.setTextureUnits=Y,this.setTexture2D=nt,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=O,this.rebindTextures=He,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ln,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function m2(r,t){function i(s,l=Es){let c;const h=Oe.getTransfer(l);if(s===Ai)return r.UNSIGNED_BYTE;if(s===yp)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Mp)return r.UNSIGNED_SHORT_5_5_5_1;if(s===nx)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===ix)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===tx)return r.BYTE;if(s===ex)return r.SHORT;if(s===xl)return r.UNSIGNED_SHORT;if(s===Sp)return r.INT;if(s===pa)return r.UNSIGNED_INT;if(s===Ji)return r.FLOAT;if(s===ka)return r.HALF_FLOAT;if(s===ax)return r.ALPHA;if(s===sx)return r.RGB;if(s===$i)return r.RGBA;if(s===Xa)return r.DEPTH_COMPONENT;if(s===$s)return r.DEPTH_STENCIL;if(s===Ep)return r.RED;if(s===bp)return r.RED_INTEGER;if(s===er)return r.RG;if(s===Tp)return r.RG_INTEGER;if(s===Ap)return r.RGBA_INTEGER;if(s===uu||s===fu||s===hu||s===du)if(h===tn)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===uu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===fu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===hu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===du)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===uu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===fu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===hu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===du)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ud||s===Ld||s===Od||s===Pd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Ud)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ld)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Od)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Pd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Id||s===zd||s===Bd||s===Fd||s===Gd||s===gu||s===Hd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Id||s===zd)return h===tn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Bd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===Fd)return c.COMPRESSED_R11_EAC;if(s===Gd)return c.COMPRESSED_SIGNED_R11_EAC;if(s===gu)return c.COMPRESSED_RG11_EAC;if(s===Hd)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Vd||s===kd||s===Xd||s===Wd||s===qd||s===Yd||s===jd||s===Zd||s===Kd||s===Qd||s===Jd||s===$d||s===tp||s===ep)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Vd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===kd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Xd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Wd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===qd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Yd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===jd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Zd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Kd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Qd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Jd)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===$d)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===tp)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ep)return h===tn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===np||s===ip||s===ap)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===np)return h===tn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ip)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ap)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===sp||s===rp||s===_u||s===op)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===sp)return c.COMPRESSED_RED_RGTC1_EXT;if(s===rp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===_u)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===op)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Sl?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const g2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_2=`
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

}`;class v2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new mx(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ma({vertexShader:g2,fragmentShader:_2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new vn(new Cu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x2 extends nr{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,v=null,S=null,g=null,M=null,b=null;const R=typeof XRWebGLBinding<"u",y=new v2,x={},w=i.getContextAttributes();let N=null,U=null;const V=[],P=[],B=new xe;let T=null;const I=new zi;I.viewport=new bn;const K=new zi;K.viewport=new bn;const G=[I,K],$=new R1;let ft=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let bt=V[ot];return bt===void 0&&(bt=new Zh,V[ot]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(ot){let bt=V[ot];return bt===void 0&&(bt=new Zh,V[ot]=bt),bt.getGripSpace()},this.getHand=function(ot){let bt=V[ot];return bt===void 0&&(bt=new Zh,V[ot]=bt),bt.getHandSpace()};function Y(ot){const bt=P.indexOf(ot.inputSource);if(bt===-1)return;const Rt=V[bt];Rt!==void 0&&(Rt.update(ot.inputSource,ot.frame,p||h),Rt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function L(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",L),l.removeEventListener("inputsourceschange",z);for(let ot=0;ot<V.length;ot++){const bt=P[ot];bt!==null&&(P[ot]=null,V[ot].disconnect(bt))}ft=null,gt=null,y.reset();for(const ot in x)delete x[ot];t.setRenderTarget(N),M=null,g=null,S=null,l=null,U=null,Ot.stop(),s.isPresenting=!1,t.setPixelRatio(T),t.setSize(B.width,B.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){c=ot,s.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){d=ot,s.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(ot){p=ot},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return S===null&&R&&(S=new XRWebGLBinding(l,i)),S},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(ot){if(l=ot,l!==null){if(N=t.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",L),l.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await i.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(B),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,qt=null,re=null;w.depth&&(re=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Rt=w.stencil?$s:Xa,qt=w.stencil?Sl:pa);const ie={colorFormat:i.RGBA8,depthFormat:re,scaleFactor:c};S=this.getBinding(),g=S.createProjectionLayer(ie),l.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),U=new da(g.textureWidth,g.textureHeight,{format:$i,type:Ai,depthTexture:new lo(g.textureWidth,g.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Rt),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new da(M.framebufferWidth,M.framebufferHeight,{format:$i,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),Ot.setContext(l),Ot.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(ot){for(let bt=0;bt<ot.removed.length;bt++){const Rt=ot.removed[bt],qt=P.indexOf(Rt);qt>=0&&(P[qt]=null,V[qt].disconnect(Rt))}for(let bt=0;bt<ot.added.length;bt++){const Rt=ot.added[bt];let qt=P.indexOf(Rt);if(qt===-1){for(let ie=0;ie<V.length;ie++)if(ie>=P.length){P.push(Rt),qt=ie;break}else if(P[ie]===null){P[ie]=Rt,qt=ie;break}if(qt===-1)break}const re=V[qt];re&&re.connect(Rt)}}const nt=new W,vt=new W;function Tt(ot,bt,Rt){nt.setFromMatrixPosition(bt.matrixWorld),vt.setFromMatrixPosition(Rt.matrixWorld);const qt=nt.distanceTo(vt),re=bt.projectionMatrix.elements,ie=Rt.projectionMatrix.elements,Ge=re[14]/(re[10]-1),me=re[14]/(re[10]+1),Se=(re[9]+1)/re[5],He=(re[9]-1)/re[5],fe=(re[8]-1)/re[0],ln=(ie[8]+1)/ie[0],We=Ge*fe,Sn=Ge*ln,X=qt/(-fe+ln),qe=X*-fe;if(bt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(qe),ot.translateZ(X),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),re[10]===-1)ot.projectionMatrix.copy(bt.projectionMatrix),ot.projectionMatrixInverse.copy(bt.projectionMatrixInverse);else{const Ee=Ge+X,Ie=me+X,Dt=We-qe,Ye=Sn+(qt-qe),D=Se*me/Ie*Ee,E=He*me/Ie*Ee;ot.projectionMatrix.makePerspective(Dt,Ye,D,E,Ee,Ie),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function O(ot,bt){bt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(bt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(l===null)return;let bt=ot.near,Rt=ot.far;y.texture!==null&&(y.depthNear>0&&(bt=y.depthNear),y.depthFar>0&&(Rt=y.depthFar)),$.near=K.near=I.near=bt,$.far=K.far=I.far=Rt,(ft!==$.near||gt!==$.far)&&(l.updateRenderState({depthNear:$.near,depthFar:$.far}),ft=$.near,gt=$.far),$.layers.mask=ot.layers.mask|6,I.layers.mask=$.layers.mask&-5,K.layers.mask=$.layers.mask&-3;const qt=ot.parent,re=$.cameras;O($,qt);for(let ie=0;ie<re.length;ie++)O(re[ie],qt);re.length===2?Tt($,I,K):$.projectionMatrix.copy(I.projectionMatrix),Q(ot,$,qt)};function Q(ot,bt,Rt){Rt===null?ot.matrix.copy(bt.matrixWorld):(ot.matrix.copy(Rt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(bt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(bt.projectionMatrix),ot.projectionMatrixInverse.copy(bt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Ml*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(g===null&&M===null))return m},this.setFoveation=function(ot){m=ot,g!==null&&(g.fixedFoveation=ot),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ot)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh($)},this.getCameraTexture=function(ot){return x[ot]};let Mt=null;function Nt(ot,bt){if(v=bt.getViewerPose(p||h),b=bt,v!==null){const Rt=v.views;M!==null&&(t.setRenderTargetFramebuffer(U,M.framebuffer),t.setRenderTarget(U));let qt=!1;Rt.length!==$.cameras.length&&($.cameras.length=0,qt=!0);for(let me=0;me<Rt.length;me++){const Se=Rt[me];let He=null;if(M!==null)He=M.getViewport(Se);else{const ln=S.getViewSubImage(g,Se);He=ln.viewport,me===0&&(t.setRenderTargetTextures(U,ln.colorTexture,ln.depthStencilTexture),t.setRenderTarget(U))}let fe=G[me];fe===void 0&&(fe=new zi,fe.layers.enable(me),fe.viewport=new bn,G[me]=fe),fe.matrix.fromArray(Se.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Se.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(He.x,He.y,He.width,He.height),me===0&&($.matrix.copy(fe.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),qt===!0&&$.cameras.push(fe)}const re=l.enabledFeatures;if(re&&re.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){S=s.getBinding();const me=S.getDepthInformation(Rt[0]);me&&me.isValid&&me.texture&&y.init(me,l.renderState)}if(re&&re.includes("camera-access")&&R){t.state.unbindTexture(),S=s.getBinding();for(let me=0;me<Rt.length;me++){const Se=Rt[me].camera;if(Se){let He=x[Se];He||(He=new mx,x[Se]=He);const fe=S.getCameraImage(Se);He.sourceTexture=fe}}}}for(let Rt=0;Rt<V.length;Rt++){const qt=P[Rt],re=V[Rt];qt!==null&&re!==void 0&&re.update(qt,bt,p||h)}Mt&&Mt(ot,bt),bt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:bt}),b=null}const Ot=new xx;Ot.setAnimationLoop(Nt),this.setAnimationLoop=function(ot){Mt=ot},this.dispose=function(){}}}const S2=new nn,Ax=new pe;Ax.set(-1,0,0,0,1,0,0,0,1);function y2(r,t){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function s(y,x){x.color.getRGB(y.fogColor.value,gx(r)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function l(y,x,w,N,U){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?c(y,x):x.isMeshLambertMaterial?(c(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(c(y,x),S(y,x)):x.isMeshPhongMaterial?(c(y,x),v(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(c(y,x),g(y,x),x.isMeshPhysicalMaterial&&M(y,x,U)):x.isMeshMatcapMaterial?(c(y,x),b(y,x)):x.isMeshDepthMaterial?c(y,x):x.isMeshDistanceMaterial?(c(y,x),R(y,x)):x.isMeshNormalMaterial?c(y,x):x.isLineBasicMaterial?(h(y,x),x.isLineDashedMaterial&&d(y,x)):x.isPointsMaterial?m(y,x,w,N):x.isSpriteMaterial?p(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===ri&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===ri&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const w=t.get(x),N=w.envMap,U=w.envMapRotation;N&&(y.envMap.value=N,y.envMapRotation.value.setFromMatrix4(S2.makeRotationFromEuler(U)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Ax),y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function d(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function m(y,x,w,N){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*w,y.scale.value=N*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function v(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function S(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function g(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function M(y,x,w){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ri&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,x){x.matcap&&(y.matcap.value=x.matcap)}function R(y,x){const w=t.get(x).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function M2(r,t,i,s){let l={},c={},h=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,N){const U=N.program;s.uniformBlockBinding(w,U)}function p(w,N){let U=l[w.id];U===void 0&&(b(w),U=v(w),l[w.id]=U,w.addEventListener("dispose",y));const V=N.program;s.updateUBOMapping(w,V);const P=t.render.frame;c[w.id]!==P&&(g(w),c[w.id]=P)}function v(w){const N=S();w.__bindingPointIndex=N;const U=r.createBuffer(),V=w.__size,P=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,U),r.bufferData(r.UNIFORM_BUFFER,V,P),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,U),U}function S(){for(let w=0;w<d;w++)if(h.indexOf(w)===-1)return h.push(w),w;return Le("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(w){const N=l[w.id],U=w.uniforms,V=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let P=0,B=U.length;P<B;P++){const T=Array.isArray(U[P])?U[P]:[U[P]];for(let I=0,K=T.length;I<K;I++){const G=T[I];if(M(G,P,I,V)===!0){const $=G.__offset,ft=Array.isArray(G.value)?G.value:[G.value];let gt=0;for(let Y=0;Y<ft.length;Y++){const L=ft[Y],z=R(L);typeof L=="number"||typeof L=="boolean"?(G.__data[0]=L,r.bufferSubData(r.UNIFORM_BUFFER,$+gt,G.__data)):L.isMatrix3?(G.__data[0]=L.elements[0],G.__data[1]=L.elements[1],G.__data[2]=L.elements[2],G.__data[3]=0,G.__data[4]=L.elements[3],G.__data[5]=L.elements[4],G.__data[6]=L.elements[5],G.__data[7]=0,G.__data[8]=L.elements[6],G.__data[9]=L.elements[7],G.__data[10]=L.elements[8],G.__data[11]=0):ArrayBuffer.isView(L)?G.__data.set(new L.constructor(L.buffer,L.byteOffset,G.__data.length)):(L.toArray(G.__data,gt),gt+=z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,$,G.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(w,N,U,V){const P=w.value,B=N+"_"+U;if(V[B]===void 0)return typeof P=="number"||typeof P=="boolean"?V[B]=P:ArrayBuffer.isView(P)?V[B]=P.slice():V[B]=P.clone(),!0;{const T=V[B];if(typeof P=="number"||typeof P=="boolean"){if(T!==P)return V[B]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(T.equals(P)===!1)return T.copy(P),!0}}return!1}function b(w){const N=w.uniforms;let U=0;const V=16;for(let B=0,T=N.length;B<T;B++){const I=Array.isArray(N[B])?N[B]:[N[B]];for(let K=0,G=I.length;K<G;K++){const $=I[K],ft=Array.isArray($.value)?$.value:[$.value];for(let gt=0,Y=ft.length;gt<Y;gt++){const L=ft[gt],z=R(L),nt=U%V,vt=nt%z.boundary,Tt=nt+vt;U+=vt,Tt!==0&&V-Tt<z.storage&&(U+=V-Tt),$.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=U,U+=z.storage}}}const P=U%V;return P>0&&(U+=V-P),w.__size=U,w.__cache={},this}function R(w){const N={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(N.boundary=4,N.storage=4):w.isVector2?(N.boundary=8,N.storage=8):w.isVector3||w.isColor?(N.boundary=16,N.storage=12):w.isVector4?(N.boundary=16,N.storage=16):w.isMatrix3?(N.boundary=48,N.storage=48):w.isMatrix4?(N.boundary=64,N.storage=64):w.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(N.boundary=16,N.storage=w.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",w),N}function y(w){const N=w.target;N.removeEventListener("dispose",y);const U=h.indexOf(N.__bindingPointIndex);h.splice(U,1),r.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function x(){for(const w in l)r.deleteBuffer(l[w]);h=[],l={},c={}}return{bind:m,update:p,dispose:x}}const E2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function b2(){return ra===null&&(ra=new dx(E2,16,16,er,ka),ra.name="DFG_LUT",ra.minFilter=ei,ra.magFilter=ei,ra.wrapS=ua,ra.wrapT=ua,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class T2{constructor(t={}){const{canvas:i=xM(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:g=!1,outputBufferType:M=Ai}=t;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const R=M,y=new Set([Ap,Tp,bp]),x=new Set([Ai,pa,xl,Sl,yp,Mp]),w=new Uint32Array(4),N=new Int32Array(4),U=new W;let V=null,P=null;const B=[],T=[];let I=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ha,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const K=this;let G=!1,$=null;this._outputColorSpace=Ii;let ft=0,gt=0,Y=null,L=-1,z=null;const nt=new bn,vt=new bn;let Tt=null;const O=new Ce(0);let Q=0,Mt=i.width,Nt=i.height,Ot=1,ot=null,bt=null;const Rt=new bn(0,0,Mt,Nt),qt=new bn(0,0,Mt,Nt);let re=!1;const ie=new Lp;let Ge=!1,me=!1;const Se=new nn,He=new W,fe=new bn,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function Sn(){return Y===null?Ot:1}let X=s;function qe(A,q){return i.getContext(A,q)}try{const A={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:S};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${_p}`),i.addEventListener("webglcontextlost",Et,!1),i.addEventListener("webglcontextrestored",Qt,!1),i.addEventListener("webglcontextcreationerror",ce,!1),X===null){const q="webgl2";if(X=qe(q,A),X===null)throw qe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Le("WebGLRenderer: "+A.message),A}let Ee,Ie,Dt,Ye,D,E,Z,_t,At,Ut,zt,ut,ht,Ft,Gt,Pt,Lt,he,le,ye,H,Ct,dt;function Xt(){Ee=new bT(X),Ee.init(),H=new m2(X,Ee),Ie=new gT(X,Ee,t,H),Dt=new d2(X,Ee),Ie.reversedDepthBuffer&&g&&Dt.buffers.depth.setReversed(!0),Ye=new RT(X),D=new $A,E=new p2(X,Ee,Dt,D,Ie,H,Ye),Z=new ET(K),_t=new N1(X),Ct=new pT(X,_t),At=new TT(X,_t,Ye,Ct),Ut=new wT(X,At,_t,Ct,Ye),he=new CT(X,Ie,E),Gt=new _T(D),zt=new JA(K,Z,Ee,Ie,Ct,Gt),ut=new y2(K,D),ht=new e2,Ft=new o2(Ee),Lt=new dT(K,Z,Dt,Ut,b,m),Pt=new h2(K,Ut,Ie),dt=new M2(X,Ye,Ie,Dt),le=new mT(X,Ee,Ye),ye=new AT(X,Ee,Ye),Ye.programs=zt.programs,K.capabilities=Ie,K.extensions=Ee,K.properties=D,K.renderLists=ht,K.shadowMap=Pt,K.state=Dt,K.info=Ye}Xt(),R!==Ai&&(I=new NT(R,i.width,i.height,l,c));const Bt=new x2(K,X);this.xr=Bt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(A){A!==void 0&&(Ot=A,this.setSize(Mt,Nt,!1))},this.getSize=function(A){return A.set(Mt,Nt)},this.setSize=function(A,q,rt=!0){if(Bt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=A,Nt=q,i.width=Math.floor(A*Ot),i.height=Math.floor(q*Ot),rt===!0&&(i.style.width=A+"px",i.style.height=q+"px"),I!==null&&I.setSize(i.width,i.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Mt*Ot,Nt*Ot).floor()},this.setDrawingBufferSize=function(A,q,rt){Mt=A,Nt=q,Ot=rt,i.width=Math.floor(A*rt),i.height=Math.floor(q*rt),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(R===Ai){Le("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){oe("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,q,rt,tt){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,q,rt,tt),Dt.viewport(nt.copy(Rt).multiplyScalar(Ot).round())},this.getScissor=function(A){return A.copy(qt)},this.setScissor=function(A,q,rt,tt){A.isVector4?qt.set(A.x,A.y,A.z,A.w):qt.set(A,q,rt,tt),Dt.scissor(vt.copy(qt).multiplyScalar(Ot).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(A){Dt.setScissorTest(re=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,rt=!0){let tt=0;if(A){let st=!1;if(Y!==null){const Wt=Y.texture.format;st=y.has(Wt)}if(st){const Wt=Y.texture.type,Kt=x.has(Wt),kt=Lt.getClearColor(),$t=Lt.getClearAlpha(),Jt=kt.r,ae=kt.g,ge=kt.b;Kt?(w[0]=Jt,w[1]=ae,w[2]=ge,w[3]=$t,X.clearBufferuiv(X.COLOR,0,w)):(N[0]=Jt,N[1]=ae,N[2]=ge,N[3]=$t,X.clearBufferiv(X.COLOR,0,N))}else tt|=X.COLOR_BUFFER_BIT}q&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),$=A},this.dispose=function(){i.removeEventListener("webglcontextlost",Et,!1),i.removeEventListener("webglcontextrestored",Qt,!1),i.removeEventListener("webglcontextcreationerror",ce,!1),Lt.dispose(),ht.dispose(),Ft.dispose(),D.dispose(),Z.dispose(),Ut.dispose(),Ct.dispose(),dt.dispose(),zt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Wa),Bt.removeEventListener("sessionend",qa),J.stop()};function Et(A){A.preventDefault(),yu("WebGLRenderer: Context Lost."),G=!0}function Qt(){yu("WebGLRenderer: Context Restored."),G=!1;const A=Ye.autoReset,q=Pt.enabled,rt=Pt.autoUpdate,tt=Pt.needsUpdate,st=Pt.type;Xt(),Ye.autoReset=A,Pt.enabled=q,Pt.autoUpdate=rt,Pt.needsUpdate=tt,Pt.type=st}function ce(A){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function cn(A){const q=A.target;q.removeEventListener("dispose",cn),Pe(q)}function Pe(A){Vt(A),D.remove(A)}function Vt(A){const q=D.get(A).programs;q!==void 0&&(q.forEach(function(rt){zt.releaseProgram(rt)}),A.isShaderMaterial&&zt.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,rt,tt,st,Wt){q===null&&(q=ln);const Kt=st.isMesh&&st.matrixWorld.determinant()<0,kt=Gn(A,q,rt,tt,st);Dt.setMaterial(tt,Kt);let $t=rt.index,Jt=1;if(tt.wireframe===!0){if($t=At.getWireframeAttribute(rt),$t===void 0)return;Jt=2}const ae=rt.drawRange,ge=rt.attributes.position;let ne=ae.start*Jt,ze=(ae.start+ae.count)*Jt;Wt!==null&&(ne=Math.max(ne,Wt.start*Jt),ze=Math.min(ze,(Wt.start+Wt.count)*Jt)),$t!==null?(ne=Math.max(ne,0),ze=Math.min(ze,$t.count)):ge!=null&&(ne=Math.max(ne,0),ze=Math.min(ze,ge.count));const mn=ze-ne;if(mn<0||mn===1/0)return;Ct.setup(st,tt,kt,rt,$t);let un,Ze=le;if($t!==null&&(un=_t.get($t),Ze=ye,Ze.setIndex(un)),st.isMesh)tt.wireframe===!0?(Dt.setLineWidth(tt.wireframeLinewidth*Sn()),Ze.setMode(X.LINES)):Ze.setMode(X.TRIANGLES);else if(st.isLine){let Ke=tt.linewidth;Ke===void 0&&(Ke=1),Dt.setLineWidth(Ke*Sn()),st.isLineSegments?Ze.setMode(X.LINES):st.isLineLoop?Ze.setMode(X.LINE_LOOP):Ze.setMode(X.LINE_STRIP)}else st.isPoints?Ze.setMode(X.POINTS):st.isSprite&&Ze.setMode(X.TRIANGLES);if(st.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Ze.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const Ke=st._multiDrawStarts,jt=st._multiDrawCounts,Qn=st._multiDrawCount,Te=$t?_t.get($t).bytesPerElement:1,In=D.get(tt).currentProgram.getUniforms();for(let mi=0;mi<Qn;mi++)In.setValue(X,"_gl_DrawID",mi),Ze.render(Ke[mi]/Te,jt[mi])}else if(st.isInstancedMesh)Ze.renderInstances(ne,mn,st.count);else if(rt.isInstancedBufferGeometry){const Ke=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,jt=Math.min(rt.instanceCount,Ke);Ze.renderInstances(ne,mn,jt)}else Ze.render(ne,mn)};function Zn(A,q,rt){A.transparent===!0&&A.side===pi&&A.forceSinglePass===!1?(A.side=ri,A.needsUpdate=!0,Zt(A,q,rt),A.side=Ts,A.needsUpdate=!0,Zt(A,q,rt),A.side=pi):Zt(A,q,rt)}this.compile=function(A,q,rt=null){rt===null&&(rt=A),P=Ft.get(rt),P.init(q),T.push(P),rt.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),A!==rt&&A.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),P.setupLights();const tt=new Set;return A.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Wt=st.material;if(Wt)if(Array.isArray(Wt))for(let Kt=0;Kt<Wt.length;Kt++){const kt=Wt[Kt];Zn(kt,rt,st),tt.add(kt)}else Zn(Wt,rt,st),tt.add(Wt)}),P=T.pop(),tt},this.compileAsync=function(A,q,rt=null){const tt=this.compile(A,q,rt);return new Promise(st=>{function Wt(){if(tt.forEach(function(Kt){D.get(Kt).currentProgram.isReady()&&tt.delete(Kt)}),tt.size===0){st(A);return}setTimeout(Wt,10)}Ee.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let Gi=null;function ga(A){Gi&&Gi(A)}function Wa(){J.stop()}function qa(){J.start()}const J=new xx;J.setAnimationLoop(ga),typeof self<"u"&&J.setContext(self),this.setAnimationLoop=function(A){Gi=A,Bt.setAnimationLoop(A),A===null?J.stop():J.start()},Bt.addEventListener("sessionstart",Wa),Bt.addEventListener("sessionend",qa),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;$!==null&&$.renderStart(A,q);const rt=Bt.enabled===!0&&Bt.isPresenting===!0,tt=I!==null&&(Y===null||rt)&&I.begin(K,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(q),q=Bt.getCamera()),A.isScene===!0&&A.onBeforeRender(K,A,q,Y),P=Ft.get(A,T.length),P.init(q),P.state.textureUnits=E.getTextureUnits(),T.push(P),Se.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ie.setFromProjectionMatrix(Se,fa,q.reversedDepth),me=this.localClippingEnabled,Ge=Gt.init(this.clippingPlanes,me),V=ht.get(A,B.length),V.init(),B.push(V),Bt.enabled===!0&&Bt.isPresenting===!0){const Kt=K.xr.getDepthSensingMesh();Kt!==null&&pt(Kt,q,-1/0,K.sortObjects)}pt(A,q,0,K.sortObjects),V.finish(),K.sortObjects===!0&&V.sort(ot,bt),We=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,We&&Lt.addToRenderList(V,A),this.info.render.frame++,Ge===!0&&Gt.beginShadows();const st=P.state.shadowsArray;if(Pt.render(st,A,q),Ge===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(tt&&I.hasRenderPass())===!1){const Kt=V.opaque,kt=V.transmissive;if(P.setupLights(),q.isArrayCamera){const $t=q.cameras;if(kt.length>0)for(let Jt=0,ae=$t.length;Jt<ae;Jt++){const ge=$t[Jt];wt(Kt,kt,A,ge)}We&&Lt.render(A);for(let Jt=0,ae=$t.length;Jt<ae;Jt++){const ge=$t[Jt];It(V,A,ge,ge.viewport)}}else kt.length>0&&wt(Kt,kt,A,q),We&&Lt.render(A),It(V,A,q)}Y!==null&&gt===0&&(E.updateMultisampleRenderTarget(Y),E.updateRenderTargetMipmap(Y)),tt&&I.end(K),A.isScene===!0&&A.onAfterRender(K,A,q),Ct.resetDefaultState(),L=-1,z=null,T.pop(),T.length>0?(P=T[T.length-1],E.setTextureUnits(P.state.textureUnits),Ge===!0&&Gt.setGlobalState(K.clippingPlanes,P.state.camera)):P=null,B.pop(),B.length>0?V=B[B.length-1]:V=null,$!==null&&$.renderEnd()};function pt(A,q,rt,tt){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLightProbeGrid)P.pushLightProbeGrid(A);else if(A.isLight)P.pushLight(A),A.castShadow&&P.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ie.intersectsSprite(A)){tt&&fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);const Kt=Ut.update(A),kt=A.material;kt.visible&&V.push(A,Kt,kt,rt,fe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ie.intersectsObject(A))){const Kt=Ut.update(A),kt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),fe.copy(A.boundingSphere.center)):(Kt.boundingSphere===null&&Kt.computeBoundingSphere(),fe.copy(Kt.boundingSphere.center)),fe.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(kt)){const $t=Kt.groups;for(let Jt=0,ae=$t.length;Jt<ae;Jt++){const ge=$t[Jt],ne=kt[ge.materialIndex];ne&&ne.visible&&V.push(A,Kt,ne,rt,fe.z,ge)}}else kt.visible&&V.push(A,Kt,kt,rt,fe.z,null)}}const Wt=A.children;for(let Kt=0,kt=Wt.length;Kt<kt;Kt++)pt(Wt[Kt],q,rt,tt)}function It(A,q,rt,tt){const{opaque:st,transmissive:Wt,transparent:Kt}=A;P.setupLightsView(rt),Ge===!0&&Gt.setGlobalState(K.clippingPlanes,rt),tt&&Dt.viewport(nt.copy(tt)),st.length>0&&et(st,q,rt),Wt.length>0&&et(Wt,q,rt),Kt.length>0&&et(Kt,q,rt),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function wt(A,q,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[tt.id]===void 0){const ne=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[tt.id]=new da(1,1,{generateMipmaps:!0,type:ne?ka:Ai,minFilter:Js,samples:Math.max(4,Ie.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}const Wt=P.state.transmissionRenderTarget[tt.id],Kt=tt.viewport||nt;Wt.setSize(Kt.z*K.transmissionResolutionScale,Kt.w*K.transmissionResolutionScale);const kt=K.getRenderTarget(),$t=K.getActiveCubeFace(),Jt=K.getActiveMipmapLevel();K.setRenderTarget(Wt),K.getClearColor(O),Q=K.getClearAlpha(),Q<1&&K.setClearColor(16777215,.5),K.clear(),We&&Lt.render(rt);const ae=K.toneMapping;K.toneMapping=ha;const ge=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),P.setupLightsView(tt),Ge===!0&&Gt.setGlobalState(K.clippingPlanes,tt),et(A,rt,tt),E.updateMultisampleRenderTarget(Wt),E.updateRenderTargetMipmap(Wt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ze=0,mn=q.length;ze<mn;ze++){const un=q[ze],{object:Ze,geometry:Ke,material:jt,group:Qn}=un;if(jt.side===pi&&Ze.layers.test(tt.layers)){const Te=jt.side;jt.side=ri,jt.needsUpdate=!0,Ht(Ze,rt,tt,Ke,jt,Qn),jt.side=Te,jt.needsUpdate=!0,ne=!0}}ne===!0&&(E.updateMultisampleRenderTarget(Wt),E.updateRenderTargetMipmap(Wt))}K.setRenderTarget(kt,$t,Jt),K.setClearColor(O,Q),ge!==void 0&&(tt.viewport=ge),K.toneMapping=ae}function et(A,q,rt){const tt=q.isScene===!0?q.overrideMaterial:null;for(let st=0,Wt=A.length;st<Wt;st++){const Kt=A[st],{object:kt,geometry:$t,group:Jt}=Kt;let ae=Kt.material;ae.allowOverride===!0&&tt!==null&&(ae=tt),kt.layers.test(rt.layers)&&Ht(kt,q,rt,$t,ae,Jt)}}function Ht(A,q,rt,tt,st,Wt){A.onBeforeRender(K,q,rt,tt,st,Wt),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),st.onBeforeRender(K,q,rt,tt,A,Wt),st.transparent===!0&&st.side===pi&&st.forceSinglePass===!1?(st.side=ri,st.needsUpdate=!0,K.renderBufferDirect(rt,q,tt,st,A,Wt),st.side=Ts,st.needsUpdate=!0,K.renderBufferDirect(rt,q,tt,st,A,Wt),st.side=pi):K.renderBufferDirect(rt,q,tt,st,A,Wt),A.onAfterRender(K,q,rt,tt,st,Wt)}function Zt(A,q,rt){q.isScene!==!0&&(q=ln);const tt=D.get(A),st=P.state.lights,Wt=P.state.shadowsArray,Kt=st.state.version,kt=zt.getParameters(A,st.state,Wt,q,rt,P.state.lightProbeGridArray),$t=zt.getProgramCacheKey(kt);let Jt=tt.programs;tt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;const ae=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;tt.envMap=Z.get(A.envMap||tt.environment,ae),tt.envMapRotation=tt.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",cn),Jt=new Map,tt.programs=Jt);let ge=Jt.get($t);if(ge!==void 0){if(tt.currentProgram===ge&&tt.lightsStateVersion===Kt)return Ve(A,kt),ge}else kt.uniforms=zt.getUniforms(A),$!==null&&A.isNodeMaterial&&$.build(A,rt,kt),A.onBeforeCompile(kt,K),ge=zt.acquireProgram(kt,$t),Jt.set($t,ge),tt.uniforms=kt.uniforms;const ne=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ne.clippingPlanes=Gt.uniform),Ve(A,kt),tt.needsLights=Pn(A),tt.lightsStateVersion=Kt,tt.needsLights&&(ne.ambientLightColor.value=st.state.ambient,ne.lightProbe.value=st.state.probe,ne.directionalLights.value=st.state.directional,ne.directionalLightShadows.value=st.state.directionalShadow,ne.spotLights.value=st.state.spot,ne.spotLightShadows.value=st.state.spotShadow,ne.rectAreaLights.value=st.state.rectArea,ne.ltc_1.value=st.state.rectAreaLTC1,ne.ltc_2.value=st.state.rectAreaLTC2,ne.pointLights.value=st.state.point,ne.pointLightShadows.value=st.state.pointShadow,ne.hemisphereLights.value=st.state.hemi,ne.directionalShadowMatrix.value=st.state.directionalShadowMatrix,ne.spotLightMatrix.value=st.state.spotLightMatrix,ne.spotLightMap.value=st.state.spotLightMap,ne.pointShadowMatrix.value=st.state.pointShadowMatrix),tt.lightProbeGrid=P.state.lightProbeGridArray.length>0,tt.currentProgram=ge,tt.uniformsList=null,ge}function we(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=pu.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Ve(A,q){const rt=D.get(A);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.batchingColor=q.batchingColor,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function Ln(A,q){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;U.setFromMatrixPosition(q.matrixWorld);for(let rt=0,tt=A.length;rt<tt;rt++){const st=A[rt];if(st.texture!==null&&st.boundingBox.containsPoint(U))return st}return null}function Gn(A,q,rt,tt,st){q.isScene!==!0&&(q=ln),E.resetTextureUnits();const Wt=q.fog,Kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,kt=Y===null?K.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Oe.workingColorSpace,$t=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Jt=Z.get(tt.envMap||Kt,$t),ae=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ge=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),ne=!!rt.morphAttributes.position,ze=!!rt.morphAttributes.normal,mn=!!rt.morphAttributes.color;let un=ha;tt.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(un=K.toneMapping);const Ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ke=Ze!==void 0?Ze.length:0,jt=D.get(tt),Qn=P.state.lights;if(Ge===!0&&(me===!0||A!==z)){const Xe=A===z&&tt.id===L;Gt.setState(tt,A,Xe)}let Te=!1;tt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Qn.state.version||jt.outputColorSpace!==kt||st.isBatchedMesh&&jt.batching===!1||!st.isBatchedMesh&&jt.batching===!0||st.isBatchedMesh&&jt.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&jt.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&jt.instancing===!1||!st.isInstancedMesh&&jt.instancing===!0||st.isSkinnedMesh&&jt.skinning===!1||!st.isSkinnedMesh&&jt.skinning===!0||st.isInstancedMesh&&jt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&jt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&jt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&jt.instancingMorph===!1&&st.morphTexture!==null||jt.envMap!==Jt||tt.fog===!0&&jt.fog!==Wt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Gt.numPlanes||jt.numIntersection!==Gt.numIntersection)||jt.vertexAlphas!==ae||jt.vertexTangents!==ge||jt.morphTargets!==ne||jt.morphNormals!==ze||jt.morphColors!==mn||jt.toneMapping!==un||jt.morphTargetsCount!==Ke||!!jt.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(Te=!0):(Te=!0,jt.__version=tt.version);let In=jt.currentProgram;Te===!0&&(In=Zt(tt,q,st),$&&tt.isNodeMaterial&&$.onUpdateProgram(tt,In,jt));let mi=!1,Hi=!1,gi=!1;const Qe=In.getUniforms(),gn=jt.uniforms;if(Dt.useProgram(In.program)&&(mi=!0,Hi=!0,gi=!0),tt.id!==L&&(L=tt.id,Hi=!0),jt.needsLights){const Xe=Ln(P.state.lightProbeGridArray,st);jt.lightProbeGrid!==Xe&&(jt.lightProbeGrid=Xe,Hi=!0)}if(mi||z!==A){Dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Qe.setValue(X,"projectionMatrix",A.projectionMatrix),Qe.setValue(X,"viewMatrix",A.matrixWorldInverse);const ta=Qe.map.cameraPosition;ta!==void 0&&ta.setValue(X,He.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&Qe.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Qe.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,Hi=!0,gi=!0)}if(jt.needsLights&&(Qn.state.directionalShadowMap.length>0&&Qe.setValue(X,"directionalShadowMap",Qn.state.directionalShadowMap,E),Qn.state.spotShadowMap.length>0&&Qe.setValue(X,"spotShadowMap",Qn.state.spotShadowMap,E),Qn.state.pointShadowMap.length>0&&Qe.setValue(X,"pointShadowMap",Qn.state.pointShadowMap,E)),st.isSkinnedMesh){Qe.setOptional(X,st,"bindMatrix"),Qe.setOptional(X,st,"bindMatrixInverse");const Xe=st.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Qe.setValue(X,"boneTexture",Xe.boneTexture,E))}st.isBatchedMesh&&(Qe.setOptional(X,st,"batchingTexture"),Qe.setValue(X,"batchingTexture",st._matricesTexture,E),Qe.setOptional(X,st,"batchingIdTexture"),Qe.setValue(X,"batchingIdTexture",st._indirectTexture,E),Qe.setOptional(X,st,"batchingColorTexture"),st._colorsTexture!==null&&Qe.setValue(X,"batchingColorTexture",st._colorsTexture,E));const Vi=rt.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&he.update(st,rt,In),(Hi||jt.receiveShadow!==st.receiveShadow)&&(jt.receiveShadow=st.receiveShadow,Qe.setValue(X,"receiveShadow",st.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(gn.envMapIntensity.value=q.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=b2()),Hi){if(Qe.setValue(X,"toneMappingExposure",K.toneMappingExposure),jt.needsLights&&On(gn,gi),Wt&&tt.fog===!0&&ut.refreshFogUniforms(gn,Wt),ut.refreshMaterialUniforms(gn,tt,Ot,Nt,P.state.transmissionRenderTarget[A.id]),jt.needsLights&&jt.lightProbeGrid){const Xe=jt.lightProbeGrid;gn.probesSH.value=Xe.texture,gn.probesMin.value.copy(Xe.boundingBox.min),gn.probesMax.value.copy(Xe.boundingBox.max),gn.probesResolution.value.copy(Xe.resolution)}pu.upload(X,we(jt),gn,E)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(pu.upload(X,we(jt),gn,E),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Qe.setValue(X,"center",st.center),Qe.setValue(X,"modelViewMatrix",st.modelViewMatrix),Qe.setValue(X,"normalMatrix",st.normalMatrix),Qe.setValue(X,"modelMatrix",st.matrixWorld),tt.uniformsGroups!==void 0){const Xe=tt.uniformsGroups;for(let ta=0,Ya=Xe.length;ta<Ya;ta++){const Cs=Xe[ta];dt.update(Cs,In),dt.bind(Cs,In)}}return In}function On(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Pn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return gt},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,q,rt){const tt=D.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),D.get(A.texture).__webglTexture=q,D.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const rt=D.get(A);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0};const Kn=X.createFramebuffer();this.setRenderTarget=function(A,q=0,rt=0){Y=A,ft=q,gt=rt;let tt=null,st=!1,Wt=!1;if(A){const kt=D.get(A);if(kt.__useDefaultFramebuffer!==void 0){Dt.bindFramebuffer(X.FRAMEBUFFER,kt.__webglFramebuffer),nt.copy(A.viewport),vt.copy(A.scissor),Tt=A.scissorTest,Dt.viewport(nt),Dt.scissor(vt),Dt.setScissorTest(Tt),L=-1;return}else if(kt.__webglFramebuffer===void 0)E.setupRenderTarget(A);else if(kt.__hasExternalTextures)E.rebindTextures(A,D.get(A.texture).__webglTexture,D.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ae=A.depthTexture;if(kt.__boundDepthTexture!==ae){if(ae!==null&&D.has(ae)&&(A.width!==ae.image.width||A.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(A)}}const $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Wt=!0);const Jt=D.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?tt=Jt[q][rt]:tt=Jt[q],st=!0):A.samples>0&&E.useMultisampledRTT(A)===!1?tt=D.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?tt=Jt[rt]:tt=Jt,nt.copy(A.viewport),vt.copy(A.scissor),Tt=A.scissorTest}else nt.copy(Rt).multiplyScalar(Ot).floor(),vt.copy(qt).multiplyScalar(Ot).floor(),Tt=re;if(rt!==0&&(tt=Kn),Dt.bindFramebuffer(X.FRAMEBUFFER,tt)&&Dt.drawBuffers(A,tt),Dt.viewport(nt),Dt.scissor(vt),Dt.setScissorTest(Tt),st){const kt=D.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,kt.__webglTexture,rt)}else if(Wt){const kt=q;for(let $t=0;$t<A.textures.length;$t++){const Jt=D.get(A.textures[$t]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+$t,Jt.__webglTexture,rt,kt)}}else if(A!==null&&rt!==0){const kt=D.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kt.__webglTexture,rt)}L=-1},this.readRenderTargetPixels=function(A,q,rt,tt,st,Wt,Kt,kt=0){if(!(A&&A.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Kt!==void 0&&($t=$t[Kt]),$t){Dt.bindFramebuffer(X.FRAMEBUFFER,$t);try{const Jt=A.textures[kt],ae=Jt.format,ge=Jt.type;if(A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+kt),!Ie.textureFormatReadable(ae)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(ge)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-tt&&rt>=0&&rt<=A.height-st&&X.readPixels(q,rt,tt,st,H.convert(ae),H.convert(ge),Wt)}finally{const Jt=Y!==null?D.get(Y).__webglFramebuffer:null;Dt.bindFramebuffer(X.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,q,rt,tt,st,Wt,Kt,kt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Kt!==void 0&&($t=$t[Kt]),$t)if(q>=0&&q<=A.width-tt&&rt>=0&&rt<=A.height-st){Dt.bindFramebuffer(X.FRAMEBUFFER,$t);const Jt=A.textures[kt],ae=Jt.format,ge=Jt.type;if(A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+kt),!Ie.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ne),X.bufferData(X.PIXEL_PACK_BUFFER,Wt.byteLength,X.STREAM_READ),X.readPixels(q,rt,tt,st,H.convert(ae),H.convert(ge),0);const ze=Y!==null?D.get(Y).__webglFramebuffer:null;Dt.bindFramebuffer(X.FRAMEBUFFER,ze);const mn=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await SM(X,mn,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ne),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Wt),X.deleteBuffer(ne),X.deleteSync(mn),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,rt=0){const tt=Math.pow(2,-rt),st=Math.floor(A.image.width*tt),Wt=Math.floor(A.image.height*tt),Kt=q!==null?q.x:0,kt=q!==null?q.y:0;E.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,rt,0,0,Kt,kt,st,Wt),Dt.unbindTexture()};const je=X.createFramebuffer(),sr=X.createFramebuffer();this.copyTextureToTexture=function(A,q,rt=null,tt=null,st=0,Wt=0){let Kt,kt,$t,Jt,ae,ge,ne,ze,mn;const un=A.isCompressedTexture?A.mipmaps[Wt]:A.image;if(rt!==null)Kt=rt.max.x-rt.min.x,kt=rt.max.y-rt.min.y,$t=rt.isBox3?rt.max.z-rt.min.z:1,Jt=rt.min.x,ae=rt.min.y,ge=rt.isBox3?rt.min.z:0;else{const gn=Math.pow(2,-st);Kt=Math.floor(un.width*gn),kt=Math.floor(un.height*gn),A.isDataArrayTexture?$t=un.depth:A.isData3DTexture?$t=Math.floor(un.depth*gn):$t=1,Jt=0,ae=0,ge=0}tt!==null?(ne=tt.x,ze=tt.y,mn=tt.z):(ne=0,ze=0,mn=0);const Ze=H.convert(q.format),Ke=H.convert(q.type);let jt;q.isData3DTexture?(E.setTexture3D(q,0),jt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(E.setTexture2DArray(q,0),jt=X.TEXTURE_2D_ARRAY):(E.setTexture2D(q,0),jt=X.TEXTURE_2D),Dt.activeTexture(X.TEXTURE0),Dt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Dt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Dt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);const Qn=Dt.getParameter(X.UNPACK_ROW_LENGTH),Te=Dt.getParameter(X.UNPACK_IMAGE_HEIGHT),In=Dt.getParameter(X.UNPACK_SKIP_PIXELS),mi=Dt.getParameter(X.UNPACK_SKIP_ROWS),Hi=Dt.getParameter(X.UNPACK_SKIP_IMAGES);Dt.pixelStorei(X.UNPACK_ROW_LENGTH,un.width),Dt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,un.height),Dt.pixelStorei(X.UNPACK_SKIP_PIXELS,Jt),Dt.pixelStorei(X.UNPACK_SKIP_ROWS,ae),Dt.pixelStorei(X.UNPACK_SKIP_IMAGES,ge);const gi=A.isDataArrayTexture||A.isData3DTexture,Qe=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const gn=D.get(A),Vi=D.get(q),Xe=D.get(gn.__renderTarget),ta=D.get(Vi.__renderTarget);Dt.bindFramebuffer(X.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Dt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ta.__webglFramebuffer);for(let Ya=0;Ya<$t;Ya++)gi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,D.get(A).__webglTexture,st,ge+Ya),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,D.get(q).__webglTexture,Wt,mn+Ya)),X.blitFramebuffer(Jt,ae,Kt,kt,ne,ze,Kt,kt,X.DEPTH_BUFFER_BIT,X.NEAREST);Dt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(st!==0||A.isRenderTargetTexture||D.has(A)){const gn=D.get(A),Vi=D.get(q);Dt.bindFramebuffer(X.READ_FRAMEBUFFER,je),Dt.bindFramebuffer(X.DRAW_FRAMEBUFFER,sr);for(let Xe=0;Xe<$t;Xe++)gi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,gn.__webglTexture,st,ge+Xe):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,gn.__webglTexture,st),Qe?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Vi.__webglTexture,Wt,mn+Xe):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Vi.__webglTexture,Wt),st!==0?X.blitFramebuffer(Jt,ae,Kt,kt,ne,ze,Kt,kt,X.COLOR_BUFFER_BIT,X.NEAREST):Qe?X.copyTexSubImage3D(jt,Wt,ne,ze,mn+Xe,Jt,ae,Kt,kt):X.copyTexSubImage2D(jt,Wt,ne,ze,Jt,ae,Kt,kt);Dt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Qe?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(jt,Wt,ne,ze,mn,Kt,kt,$t,Ze,Ke,un.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(jt,Wt,ne,ze,mn,Kt,kt,$t,Ze,un.data):X.texSubImage3D(jt,Wt,ne,ze,mn,Kt,kt,$t,Ze,Ke,un):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Wt,ne,ze,Kt,kt,Ze,Ke,un.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Wt,ne,ze,un.width,un.height,Ze,un.data):X.texSubImage2D(X.TEXTURE_2D,Wt,ne,ze,Kt,kt,Ze,Ke,un);Dt.pixelStorei(X.UNPACK_ROW_LENGTH,Qn),Dt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Te),Dt.pixelStorei(X.UNPACK_SKIP_PIXELS,In),Dt.pixelStorei(X.UNPACK_SKIP_ROWS,mi),Dt.pixelStorei(X.UNPACK_SKIP_IMAGES,Hi),Wt===0&&q.generateMipmaps&&X.generateMipmap(jt),Dt.unbindTexture()},this.initRenderTarget=function(A){D.get(A).__webglFramebuffer===void 0&&E.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?E.setTextureCube(A,0):A.isData3DTexture?E.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?E.setTexture2DArray(A,0):E.setTexture2D(A,0),Dt.unbindTexture()},this.resetState=function(){ft=0,gt=0,Y=null,Dt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),i.unpackColorSpace=Oe._getUnpackColorSpace()}}/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */class A2{constructor(){this.ctx=null,this.droneOsc=null,this.droneOsc2=null,this.filter=null,this.gainNode=null,this.noiseNode=null,this.noiseFilter=null,this.noiseGain=null,this.isMuted=!0,this.isInitialized=!1}init(){if(!this.isInitialized)try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.isInitialized=!0,this.isMuted=!1,this.droneOsc=this.ctx.createOscillator(),this.droneOsc2=this.ctx.createOscillator(),this.filter=this.ctx.createBiquadFilter(),this.gainNode=this.ctx.createGain(),this.droneOsc.type="sine",this.droneOsc.frequency.setValueAtTime(55,this.ctx.currentTime),this.droneOsc2.type="triangle",this.droneOsc2.frequency.setValueAtTime(55.5,this.ctx.currentTime),this.filter.type="lowpass",this.filter.Q.setValueAtTime(4,this.ctx.currentTime),this.filter.frequency.setValueAtTime(140,this.ctx.currentTime),this.gainNode.gain.setValueAtTime(.18,this.ctx.currentTime),this.droneOsc.connect(this.filter),this.droneOsc2.connect(this.filter),this.filter.connect(this.gainNode),this.gainNode.connect(this.ctx.destination),this.droneOsc.start(),this.droneOsc2.start(),this.createSolarWind(),this.applyDroneLFO()}catch(t){console.warn("Web Audio API not supported or blocked",t)}}createSolarWind(){if(this.ctx)try{const t=2*this.ctx.sampleRate,i=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=i.getChannelData(0);for(let c=0;c<t;c++)s[c]=Math.random()*2-1;const l=this.ctx.createBufferSource();l.buffer=i,l.loop=!0,this.noiseFilter=this.ctx.createBiquadFilter(),this.noiseFilter.type="bandpass",this.noiseFilter.Q.setValueAtTime(1.5,this.ctx.currentTime),this.noiseFilter.frequency.setValueAtTime(400,this.ctx.currentTime),this.noiseGain=this.ctx.createGain(),this.noiseGain.gain.setValueAtTime(.015,this.ctx.currentTime),l.connect(this.noiseFilter),this.noiseFilter.connect(this.noiseGain),this.noiseGain.connect(this.ctx.destination),l.start()}catch(t){console.warn("Could not start noise channel",t)}}applyDroneLFO(){if(!this.ctx||!this.filter||!this.noiseFilter)return;const t=()=>{if(!this.ctx||!this.filter||!this.noiseFilter||this.isMuted)return;const i=this.ctx.currentTime,s=160+Math.sin(i*.4)*60,l=600+Math.cos(i*.2)*350;this.filter.frequency.setValueAtTime(s,i),this.noiseFilter.frequency.setValueAtTime(l,i),requestAnimationFrame(t)};t()}playPing(t=880,i=.1){if(!this.isInitialized||this.isMuted||!this.ctx)return;const s=this.ctx.createOscillator(),l=this.ctx.createOscillator(),c=this.ctx.createGain(),h=this.ctx.createBiquadFilter();s.type="sine",s.frequency.setValueAtTime(t,this.ctx.currentTime),s.frequency.exponentialRampToValueAtTime(t*.6,this.ctx.currentTime+1.2),l.type="triangle",l.frequency.setValueAtTime(t*.5,this.ctx.currentTime),l.frequency.exponentialRampToValueAtTime(t*.3,this.ctx.currentTime+1.2),h.type="lowpass",h.frequency.setValueAtTime(2e3,this.ctx.currentTime),h.frequency.exponentialRampToValueAtTime(300,this.ctx.currentTime+1),c.gain.setValueAtTime(0,this.ctx.currentTime),c.gain.linearRampToValueAtTime(i,this.ctx.currentTime+.05),c.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+1.5),s.connect(h),l.connect(h),h.connect(c),c.connect(this.ctx.destination),s.start(),l.start(),s.stop(this.ctx.currentTime+1.6),l.stop(this.ctx.currentTime+1.6)}setMute(t){this.isMuted=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}setIntensity(t){if(!this.ctx||!this.gainNode||!this.noiseGain)return;const i=.15+t*.05,s=.01+t*.015;this.gainNode.gain.setValueAtTime(i,this.ctx.currentTime),this.noiseGain.gain.setValueAtTime(s,this.ctx.currentTime)}getMutedState(){return this.isMuted}getIsInitialized(){return this.isInitialized}}const di=new A2,R2=(r,t,i)=>{const s=r*Math.PI/180,l=(t+180)*Math.PI/180,c=-(i*Math.cos(s)*Math.sin(l)),h=i*Math.sin(s),d=i*Math.cos(s)*Math.cos(l);return new W(c,h,d)},C2=[{name:"Tokyo",lat:35.6762,lon:139.6503,color:"#38bdf8"},{name:"New York",lat:40.7128,lon:-74.006,color:"#f43f5e"},{name:"London",lat:51.5074,lon:-.1278,color:"#10b981"},{name:"Paris",lat:48.8566,lon:2.3522,color:"#a855f7"},{name:"Berlin",lat:52.52,lon:13.405,color:"#f59e0b"},{name:"Singapore",lat:1.3521,lon:103.8198,color:"#06b6d4"},{name:"Dubai",lat:25.2048,lon:55.2708,color:"#ec4899"},{name:"Sydney",lat:-33.8688,lon:151.2093,color:"#84cc16"}],Vv=[{text:"Understanding",color:"#38bdf8"},{text:"理解",color:"#60a5fa"},{text:"Connection",color:"#10b981"},{text:"繋がり",color:"#34d399"},{text:"Bonjour",color:"#a855f7"},{text:"Conexión",color:"#f43f5e"},{text:"Welcome",color:"#f59e0b"},{text:"اتصال",color:"#ec4899"},{text:"Comprensión",color:"#fb7185"},{text:"Verbindung",color:"#84cc16"},{text:"Связь",color:"#06b6d4"}],w2=({scrollProgress:r,onNodeClick:t,onFpsUpdate:i})=>{const s=En.useRef(null),l=En.useRef(r);return En.useEffect(()=>{l.current=r},[r]),En.useEffect(()=>{if(!s.current)return;let c=s.current.clientWidth,h=s.current.clientHeight;const d=new QM;d.fog=new Up("#030712",.015);const m=new zi(60,c/h,.1,1e3);m.position.set(0,0,12);const p=new T2({antialias:!0,alpha:!1});p.setSize(c,h),p.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),p.setClearColor("#030712",1),p.toneMapping=xp,p.toneMappingExposure=1.2,s.current.appendChild(p.domElement);const v=new T1("#0f172a",1.5);d.add(v);const S=new pv("#38bdf8",3);S.position.set(5,10,7),d.add(S);const g=new pv("#a855f7",2);g.position.set(-8,-5,-6),d.add(g);const M=(J,pt)=>{if(J>.35&&J<.46&&pt>.05&&pt<.18)return!0;if(J>.12&&J<.44&&pt>.18&&pt<.44)return!(J>.34&&pt>.33||J<.16&&pt>.37);if(J>.28&&J<.42&&pt>=.44&&pt<.85){const It=(.85-pt)*.35;return Math.abs(J-.34)<It}if(J>.45&&J<.94&&pt>.1&&pt<.52)return!(J>.74&&pt>.45||J>.48&&J<.56&&pt>.46);if(J>.46&&J<.65&&pt>=.43&&pt<.76){if(J>.61&&pt>.62)return!1;const It=(.76-pt)*.4;return J-.46<It*2}return J>.78&&J<.93&&pt>.58&&pt<.81},b=()=>{const J=document.createElement("canvas");J.width=1024,J.height=512;const pt=J.getContext("2d");pt.fillStyle="#01030a",pt.fillRect(0,0,J.width,J.height),pt.strokeStyle="rgba(0, 168, 255, 0.08)",pt.lineWidth=1;for(let wt=0;wt<J.width;wt+=32)pt.beginPath(),pt.moveTo(wt,0),pt.lineTo(wt,J.height),pt.stroke();for(let wt=0;wt<J.height;wt+=32)pt.beginPath(),pt.moveTo(0,wt),pt.lineTo(J.width,wt),pt.stroke();for(let wt=0;wt<J.width;wt+=4){const et=wt/J.width;for(let Ht=0;Ht<J.height;Ht+=4){const Zt=Ht/J.height;if(M(et,Zt)){const we=.3+Math.sin(wt*.15)*.3+Math.cos(Ht*.15)*.3;pt.fillStyle=`rgba(0, 190, 255, ${Math.max(.15,we)})`,pt.fillRect(wt+1,Ht+1,1.8,1.8)}}}const It=new lv(J);return It.wrapS=mu,It.wrapT=ua,It},R=3.5,y=new la(R,64,48),x=b(),w=new hl({map:x,emissive:"#005a7f",emissiveIntensity:.85,specular:"#e0f2fe",shininess:40,transparent:!0,side:pi}),N=new vn(y,w);d.add(N);const U=new la(R*1.05,32,24),V=new oa({color:"#0284c7",transparent:!0,opacity:.15,blending:Zi,side:ri}),P=new vn(U,V);N.add(P);const B=new la(R*.98,32,24),T=new oa({color:"#030712",transparent:!0,opacity:.9}),I=new vn(B,T);N.add(I);const K=3500,G=new pn,$=new Float32Array(K*3),ft=new Float32Array(K*3);for(let J=0;J<K;J++){const pt=100+Math.random()*200,It=Math.random()*Math.PI*2,wt=Math.acos(Math.random()*2-1);$[J*3]=pt*Math.sin(wt)*Math.sin(It),$[J*3+1]=pt*Math.cos(wt),$[J*3+2]=pt*Math.sin(wt)*Math.cos(It);const et=Math.random();et>.8?(ft[J*3]=.95,ft[J*3+1]=.8,ft[J*3+2]=.4):et>.5?(ft[J*3]=.22,ft[J*3+1]=.74,ft[J*3+2]=.95):(ft[J*3]=.9,ft[J*3+1]=.95,ft[J*3+2]=1)}G.setAttribute("position",new Yn($,3)),G.setAttribute("color",new Yn(ft,3));const gt=new fp({size:1.1,vertexColors:!0,transparent:!0,opacity:.8,sizeAttenuation:!0}),Y=new rv(G,gt);d.add(Y);const L=(J,pt)=>{const It=document.createElement("canvas");It.width=256,It.height=64;const wt=It.getContext("2d");wt.clearRect(0,0,It.width,It.height);const et=wt.createLinearGradient(0,0,It.width,0);et.addColorStop(0,"rgba(3, 7, 18, 0.85)"),et.addColorStop(.5,"rgba(15, 23, 42, 0.95)"),et.addColorStop(1,"rgba(3, 7, 18, 0.85)"),wt.fillStyle=et,wt.roundRect(4,4,It.width-8,It.height-8,12),wt.fill(),wt.strokeStyle=pt,wt.lineWidth=1.5,wt.roundRect(4,4,It.width-8,It.height-8,12),wt.stroke(),wt.fillStyle="#ffffff",wt.font="bold 20px 'Space Grotesk', 'Inter', system-ui, sans-serif",wt.textAlign="center",wt.textBaseline="middle",wt.shadowColor=pt,wt.shadowBlur=6,wt.fillText(J,It.width/2,It.height/2);const Ht=new lv(It),Zt=new fx({map:Ht,transparent:!0,depthWrite:!1,blending:Zi}),we=new i1(Zt);return we.scale.set(1.5,.375,1),we},z=new Ki;d.add(z);const nt=[],vt=28,Tt=new la(.18,16,16);for(let J=0;J<vt;J++){const pt=Math.random()*Math.PI*2,It=Math.acos(Math.random()*.7-.35),wt=R*(1.12+Math.random()*.15),et=wt*Math.sin(It)*Math.sin(pt),Ht=wt*Math.cos(It),Zt=wt*Math.sin(It)*Math.cos(pt),we=J%4,Ln=["#38bdf8","#06b6d4","#a855f7","#ec4899"][we],Gn=new hl({color:Ln,emissive:Ln,emissiveIntensity:1.2,transparent:!0,opacity:.9}),On=new vn(Tt,Gn);On.position.set(et,Ht,Zt),z.add(On);const Pn=new io(.24,.25,16),Kn=new oa({color:Ln,side:pi,transparent:!0,opacity:.4}),je=new vn(Pn,Kn);je.lookAt(new W(0,0,0)),On.add(je),nt.push({mesh:On,pulseSpeed:1.5+Math.random()*1.5,pulseOffset:Math.random()*Math.PI})}const O=new pn,Q=[];for(let J=0;J<nt.length;J++)for(let pt=J+1;pt<nt.length;pt++)nt[J].mesh.position.distanceTo(nt[pt].mesh.position)<2.5&&Math.random()>.35&&Q.push(nt[J].mesh.position.x,nt[J].mesh.position.y,nt[J].mesh.position.z,nt[pt].mesh.position.x,nt[pt].mesh.position.y,nt[pt].mesh.position.z);O.setAttribute("position",new xn(Q,3));const Mt=new Fa({color:"#0ea5e9",transparent:!0,opacity:.55,blending:Zi}),Nt=new nu(O,Mt);z.add(Nt);const Ot=new Ki;d.add(Ot);const ot=1200,bt=new la(.1,8,8),Rt=new hl({color:"#06b6d4",emissive:"#0891b2",emissiveIntensity:.8}),qt=new r1(bt,Rt,ot),re=new Un,ie=[];for(let J=0;J<ot;J++){const pt=-(Math.random()*50),It=Math.random()*Math.PI*2,wt=6+Math.sin(pt*.15)*1.5+Math.random()*2.5,et=Math.sin(It)*wt,Ht=Math.cos(It)*wt;re.position.set(et,Ht,pt);const Zt=.5+Math.random()*1.2;re.scale.set(Zt,Zt,Zt),re.updateMatrix(),qt.setMatrixAt(J,re.matrix),ie.push({pos:new W(et,Ht,pt),ringIndex:Math.floor(Math.abs(pt)/2),angle:It})}qt.instanceMatrix.needsUpdate=!0,Ot.add(qt);const Ge=new pn,me=[];for(let J=0;J<ot;J+=4){const pt=(J+1)%ot,It=ie[J].pos,wt=ie[pt].pos;It.distanceTo(wt)<4&&me.push(It.x,It.y,It.z,wt.x,wt.y,wt.z)}Ge.setAttribute("position",new xn(me,3));const Se=new Fa({color:"#8b5cf6",transparent:!0,opacity:.28,blending:Zi}),He=new nu(Ge,Se);Ot.add(He);const fe=new Ki;d.add(fe);const ln=[],We=new la(.16,16,16);C2.forEach(J=>{const pt=R2(J.lat,J.lon,R);ln.push({name:J.name,pos:pt,color:J.color});const It=new hl({color:J.color,emissive:J.color,emissiveIntensity:1.8,transparent:!0,opacity:.95}),wt=new vn(We,It);wt.position.copy(pt),wt.userData={isCity:!0,name:J.name},fe.add(wt);const et=new io(.1,.45,16),Ht=new oa({color:J.color,side:pi,transparent:!0,opacity:.7}),Zt=new vn(et,Ht);Zt.lookAt(pt.clone().multiplyScalar(1.2)),wt.add(Zt)});const Sn=[];for(let J=0;J<ln.length;J++){const pt=ln[J];for(let It=1;It<=3;It++){const wt=ln[(J+It)%ln.length],et=pt.pos,Ht=wt.pos,Zt=new W().addVectors(et,Ht).multiplyScalar(.5),we=et.distanceTo(Ht)*.38+.6;Zt.normalize().multiplyScalar(R+we);const Ve=new m1(et,Zt,Ht),Ln=Ve.getPoints(32),Gn=new pn().setFromPoints(Ln),On=new Fa({color:pt.color,transparent:!0,opacity:.65,blending:Zi}),Pn=new no(Gn,On);fe.add(Pn);const Kn=Vv[(J*3+It)%Vv.length],je=L(Kn.text,Kn.color);je.position.copy(et),d.add(je),Sn.push({curve:Ve,line:Pn,textSprite:je,languageText:Kn.text,lineColor:pt.color,progress:Math.random(),speed:.003+Math.random()*.005})}}const X=new Ki;d.add(X);const qe=[];[{name:"Mercury",size:.28,dist:5.5,color:"#9ca3af",speed:.012},{name:"Venus",size:.44,dist:7.5,color:"#fed7aa",speed:.009},{name:"Mars",size:.36,dist:10.5,color:"#f87171",speed:.007},{name:"Jupiter",size:1.1,dist:14.5,color:"#fca5a5",speed:.004},{name:"Saturn",size:.9,dist:19.5,color:"#fef08a",speed:.003,hasRings:!0},{name:"Neptune",size:.65,dist:24.5,color:"#67e8f9",speed:.002}].forEach(J=>{const pt=new la(J.size,24,24),It=new hl({color:J.color,emissive:J.color,emissiveIntensity:.45,specular:"#ffffff",shininess:25}),wt=new vn(pt,It),et=new io(J.dist-.03,J.dist+.03,64),Ht=new oa({color:J.color,side:pi,transparent:!0,opacity:.12}),Zt=new vn(et,Ht);Zt.rotation.x=Math.PI/2,X.add(Zt);let we;if(J.hasRings){const Ve=new io(J.size*1.4,J.size*2.3,32),Ln=new oa({color:"#eab308",side:pi,transparent:!0,opacity:.65});we=new vn(Ve,Ln),we.rotation.x=Math.PI/2.5,wt.add(we)}X.add(wt),qe.push({mesh:wt,orbitalRadius:J.dist,speed:J.speed,theta:Math.random()*Math.PI*2,color:J.color,ring:we})});const Ie=[];qe.forEach((J,pt)=>{const It=new pn,wt=[new W(0,0,0),J.mesh.position];It.setFromPoints(wt);const et=new Fa({color:J.color,transparent:!0,opacity:.7,blending:Zi}),Ht=new no(It,et);X.add(Ht),Ie.push({line:Ht,geom:It,color:J.color,planetIndex:pt})});const Dt=new Ki;d.add(Dt);const Ye=[],D=(J,pt,It)=>{const wt=new pn,et=new Float32Array(J*3),Ht=new Float32Array(J*3),Zt=new Ce(pt);for(let Ve=0;Ve<J;Ve++){const Gn=Ve%2*Math.PI,On=Ve/J*Math.PI*6,Pn=1.2*Math.exp(.18*On),Kn=(Math.random()-.5)*(Pn*.25),je=(Math.random()-.5)*(Pn*.25),sr=(Math.random()-.5)*(Pn*.12),A=Math.cos(On*It+Gn)*Pn+Kn,q=sr,rt=Math.sin(On*It+Gn)*Pn+je;et[Ve*3]=A,et[Ve*3+1]=q,et[Ve*3+2]=rt;const tt=Math.min(1,4/Pn);Ht[Ve*3]=on.lerp(Zt.r*.4,Zt.r,tt),Ht[Ve*3+1]=on.lerp(Zt.g*.4,Zt.g,tt),Ht[Ve*3+2]=on.lerp(Zt.b*.4,Zt.b,tt)}wt.setAttribute("position",new Yn(et,3)),wt.setAttribute("color",new Yn(Ht,3));const we=new fp({size:.12,vertexColors:!0,transparent:!0,opacity:.65,blending:Zi});return new rv(wt,we)},E=D(2500,"#38bdf8",1);E.position.set(-18,5,-35),Dt.add(E),Ye.push({points:E,pos:new W(-18,5,-35),rotSpeed:.003});const Z=D(2500,"#ec4899",-1);Z.position.set(18,-4,-40),Dt.add(Z),Ye.push({points:Z,pos:new W(18,-4,-40),rotSpeed:-.002});const _t=new no(new pn().setFromPoints([new W(0,0,0),new W(-18,5,-35)]),new Fa({color:"#22d3ee",transparent:!0,opacity:.5})),At=new no(new pn().setFromPoints([new W(0,0,0),new W(18,-4,-40)]),new Fa({color:"#f472b6",transparent:!0,opacity:.5}));Dt.add(_t,At);const Ut=new Ki;d.add(Ut);const zt=180,ut=[],ht=new la(.12,8,8),Ft=["#38bdf8","#a855f7","#ec4899","#10b981","#f59e0b"];for(let J=0;J<zt;J++){const pt=25+Math.random()*45,It=Math.random()*Math.PI*2,wt=Math.acos(Math.random()*2-1),et=pt*Math.sin(wt)*Math.sin(It),Ht=pt*Math.cos(wt),Zt=pt*Math.sin(wt)*Math.cos(It),we=new W(et,Ht,Zt);ut.push(we);const Ve=Ft[J%Ft.length],Ln=new oa({color:Ve,transparent:!0,opacity:.8}),Gn=new vn(ht,Ln);Gn.position.copy(we),Ut.add(Gn)}const Gt=[];for(let J=0;J<zt;J+=2){const pt=ut[J];let It=1/0,wt=-1,et=1/0,Ht=-1;for(let Zt=0;Zt<zt;Zt++){if(J===Zt)continue;const we=pt.distanceTo(ut[Zt]);we<It?(et=It,Ht=wt,It=we,wt=Zt):we<et&&(et=we,Ht=Zt)}if(wt!==-1&&It<18){const Zt=ut[wt];Gt.push(pt.x,pt.y,pt.z,Zt.x,Zt.y,Zt.z)}if(Ht!==-1&&et<18){const Zt=ut[Ht];Gt.push(pt.x,pt.y,pt.z,Zt.x,Zt.y,Zt.z)}}const Pt=new pn;Pt.setAttribute("position",new xn(Gt,3));const Lt=new Fa({color:"#475569",transparent:!0,opacity:.35}),he=new nu(Pt,Lt);Ut.add(he);const le=new Ki;d.add(le);const ye=140,H=new pn,Ct=new Float32Array(ye*3*2);for(let J=0;J<ye;J++){const pt=Math.random()*Math.PI*2,It=2+Math.random()*12,wt=-(Math.random()*100+40),et=wt+8+Math.random()*25,Ht=Math.cos(pt)*It,Zt=Math.sin(pt)*It;Ct[J*6]=Ht,Ct[J*6+1]=Zt,Ct[J*6+2]=wt,Ct[J*6+3]=Ht,Ct[J*6+4]=Zt,Ct[J*6+5]=et}H.setAttribute("position",new Yn(Ct,3));const dt=new Fa({color:"#38bdf8",transparent:!0,opacity:.05,blending:Zi,linewidth:2}),Xt=new nu(H,dt);le.add(Xt);const Bt=new Op(5.2,.15,16,100),Et=new oa({color:"#22d3ee",transparent:!0,opacity:0,blending:Zi}),Qt=new vn(Bt,Et);Qt.rotation.x=Math.PI/2.5,d.add(Qt);const ce=new C1,cn=new xe,Pe=J=>{const pt=p.domElement.getBoundingClientRect();cn.x=(J.clientX-pt.left)/pt.width*2-1,cn.y=-((J.clientY-pt.top)/pt.height)*2+1,ce.setFromCamera(cn,m);const It=ce.intersectObjects(fe.children,!0);if(It.length>0){const wt=It[0].object;if(wt.userData&&wt.userData.isCity){const et=wt.userData.name;di.playPing(784+Math.random()*400,.15),t(et);let Ht=.5;const Zt=()=>{const we=wt.children[0],Ve=we.material;Ht<3.2?(Ht+=.18,we.scale.set(Ht,Ht,Ht),Ve.opacity=(3.2-Ht)/2.5,requestAnimationFrame(Zt)):(we.scale.set(1,1,1),Ve.opacity=.7)};Zt()}}};p.domElement.addEventListener("click",Pe);let Vt=0;const Zn=new w1;let Gi=0,ga=performance.now();const Wa=()=>{Gi++;const J=performance.now();J-ga>=1e3&&(i&&i(Math.round(Gi*1e3/(J-ga))),Gi=0,ga=J),Zn.getDelta();const pt=Zn.getElapsedTime(),It=l.current;if(Vt+=(It-Vt)*.055,di.setIntensity(Vt/7),Vt<2.5?(z.visible=!0,Nt.material.opacity=Math.max(0,Math.min(.55,(2-Vt)*.5)),nt.forEach(et=>{et.mesh.material.opacity=Math.max(0,Math.min(.9,(2-Vt)*.9))})):z.visible=!1,Vt>=.5&&Vt<3.5){Ot.visible=!0;let et=1;Vt<1.5?et=Vt-.5:Vt>2.5&&(et=3.5-Vt),et=Math.max(0,Math.min(1,et)),Rt.opacity=et*.85,Se.opacity=et*.28}else Ot.visible=!1;if(Vt>=1.5&&Vt<4.5){fe.visible=!0;let et=1;Vt<2.5?et=Vt-1.5:Vt>3.5&&(et=4.5-Vt),et=Math.max(0,Math.min(1,et)),fe.children.forEach(Ht=>{Ht instanceof vn?(Ht.material.opacity=et*.95,Ht.children[0]&&(Ht.children[0].material.opacity=et*.7)):Ht instanceof no&&(Ht.material.opacity=et*.65)})}else fe.visible=!1;if(Vt>=2.5&&Vt<5.5){X.visible=!0;let et=1;Vt<3.5?et=Vt-2.5:Vt>4.5&&(et=5.5-Vt),et=Math.max(0,Math.min(1,et)),qe.forEach(Ht=>{Ht.mesh.material.opacity=et,Ht.mesh.visible=et>.05,Ht.ring&&(Ht.ring.material.opacity=et*.65)}),Ie.forEach(Ht=>{Ht.line.material.opacity=et*.7})}else X.visible=!1;if(Vt>=3.5&&Vt<6.5){Dt.visible=!0;let et=1;Vt<4.5?et=Vt-3.5:Vt>5.5&&(et=6.5-Vt),et=Math.max(0,Math.min(1,et)),E.material.opacity=et*.65,Z.material.opacity=et*.65,_t.material.opacity=et*.5,At.material.opacity=et*.5}else Dt.visible=!1;if(Vt>=4.5){Ut.visible=!0;let et=1;Vt<5.5&&(et=Vt-4.5),et=Math.max(0,Math.min(1,et)),Lt.opacity=et*.35}else Ut.visible=!1;if(Vt>=5.5){le.visible=!0;let et=0;Vt>=5.5&&Vt<6.8?et=(Vt-5.5)*.85:Vt>=6.8&&(et=Math.max(0,.85-(Vt-6.8)*4)),dt.opacity=et;let Ht=0;Vt>=6.4&&(Ht=Math.min(.9,(Vt-6.4)*1.5)),Et.opacity=Ht,Qt.rotation.z+=.01;const Zt=1+Math.sin(pt*2)*.04;Qt.scale.set(Zt,Zt,Zt)}else le.visible=!1,Et.opacity=0;let wt=1;if(Vt>=3&&Vt<4.5){const et=(Vt-3)/1.5;wt=on.lerp(1,.3,et)}else if(Vt>=4.5&&Vt<6)wt=.3;else if(Vt>=6){const et=Math.min(1,Vt-6);wt=on.lerp(.3,1.45,et)}if(N.scale.set(wt,wt,wt),N.rotation.y+=.003,N.rotation.x=.15+Math.sin(pt*.25)*.05,nt.forEach(et=>{const Ht=pt*et.pulseSpeed+et.pulseOffset,Zt=.95+Math.sin(Ht)*.25;et.mesh.scale.set(Zt,Zt,Zt)}),fe.visible?Sn.forEach(et=>{et.progress+=et.speed,et.progress>1&&(et.progress=0);const Ht=et.curve.getPointAt(et.progress);et.textSprite.position.copy(Ht),et.textSprite.quaternion.copy(m.quaternion);const Zt=.65+Math.sin(pt*4+et.progress*10)*.1;et.textSprite.scale.set(Zt*1.5,Zt*.375,1)}):Sn.forEach(et=>{et.textSprite.position.set(200,200,200)}),X.visible&&qe.forEach((et,Ht)=>{et.theta+=et.speed;const Zt=Math.sin(et.theta)*et.orbitalRadius,we=Math.cos(et.theta)*et.orbitalRadius;et.mesh.position.set(Zt,0,we),et.mesh.rotation.y+=.015;const Ln=Ie[Ht].geom.getAttribute("position");Ln.setXYZ(1,Zt,0,we),Ln.needsUpdate=!0}),Dt.visible&&Ye.forEach(et=>{et.points.rotation.y+=et.rotSpeed,et.points.rotation.x=Math.sin(pt*.12)*.12}),Vt>=0&&Vt<1){const et=Vt;m.position.x=0,m.position.y=on.lerp(1.2,0,et),m.position.z=on.lerp(12,7.8,et),m.lookAt(0,0,0)}else if(Vt>=1&&Vt<2){const et=Vt-1;m.position.x=on.lerp(0,3.8,et),m.position.y=on.lerp(0,-2.4,et),m.position.z=on.lerp(7.8,-25,et);const Ht=new W(0,0,on.lerp(0,-35,et));m.lookAt(Ht)}else if(Vt>=2&&Vt<3){const et=Vt-2;m.position.x=on.lerp(3.8,0,et),m.position.y=on.lerp(-2.4,3.2,et),m.position.z=on.lerp(-25,11.5,et),m.lookAt(0,0,0)}else if(Vt>=3&&Vt<4){const et=Vt-3;m.position.x=on.lerp(0,0,et),m.position.y=on.lerp(3.2,14,et),m.position.z=on.lerp(11.5,34,et),m.lookAt(0,0,0)}else if(Vt>=4&&Vt<5){const et=Vt-4;m.position.x=on.lerp(0,-5,et),m.position.y=on.lerp(14,8,et),m.position.z=on.lerp(34,68,et);const Ht=new W(on.lerp(0,-6,et),0,on.lerp(0,-15,et));m.lookAt(Ht)}else if(Vt>=5&&Vt<6){const et=Vt-5;m.position.x=on.lerp(-5,8,et),m.position.y=on.lerp(8,12,et),m.position.z=on.lerp(68,48,et);const Ht=new W(0,0,0);m.lookAt(Ht)}else if(Vt>=6&&Vt<7){const et=Vt-6,Ht=Math.pow(et-1,3)+1;m.position.x=on.lerp(8,0,Ht),m.position.y=on.lerp(12,0,Ht),m.position.z=on.lerp(48,10.8,Ht),m.lookAt(0,0,0)}else{const et=pt*.18;m.position.x=Math.sin(et)*1.5,m.position.y=Math.cos(et)*.8,m.position.z=10.8+Math.sin(et*2)*.6,m.lookAt(0,0,0)}p.render(d,m),requestAnimationFrame(Wa)};Wa();const qa=new ResizeObserver(J=>{for(let pt of J)c=pt.contentRect.width,h=pt.contentRect.height,m.aspect=c/h,m.updateProjectionMatrix(),p.setSize(c,h)});return qa.observe(s.current),()=>{qa.disconnect(),p.domElement.removeEventListener("click",Pe),s.current&&p.domElement&&s.current.removeChild(p.domElement),y.dispose(),x.dispose(),w.dispose(),U.dispose(),V.dispose(),B.dispose(),T.dispose(),G.dispose(),gt.dispose(),Tt.dispose(),O.dispose(),Mt.dispose(),bt.dispose(),Rt.dispose(),Ge.dispose(),Se.dispose(),We.dispose(),Sn.forEach(J=>{var pt;(pt=J.textSprite.material.map)==null||pt.dispose(),J.textSprite.material.dispose()}),qe.forEach(J=>{J.mesh.geometry.dispose(),Array.isArray(J.mesh.material)?J.mesh.material.forEach(pt=>pt.dispose()):J.mesh.material.dispose(),J.ring&&J.ring.geometry.dispose()}),Ie.forEach(J=>{J.line.geometry.dispose(),J.line.material.dispose()}),Ye.forEach(J=>{J.points.geometry.dispose(),J.points.material.dispose()}),ht.dispose(),Pt.dispose(),Lt.dispose(),H.dispose(),dt.dispose(),Bt.dispose(),Et.dispose(),p.dispose()}},[t,i]),St.jsx("div",{id:"webgl-canvas-container",className:"w-full h-full relative outline-none",ref:s})};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D2=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),N2=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),kv=r=>{const t=N2(r);return t.charAt(0).toUpperCase()+t.slice(1)},Rx=(...r)=>r.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),U2=r=>{for(const t in r)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var L2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O2=En.forwardRef(({color:r="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...d},m)=>En.createElement("svg",{ref:m,...L2,width:t,height:t,stroke:r,strokeWidth:s?Number(i)*24/Number(t):i,className:Rx("lucide",l),...!c&&!U2(d)&&{"aria-hidden":"true"},...d},[...h.map(([p,v])=>En.createElement(p,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fi=(r,t)=>{const i=En.forwardRef(({className:s,...l},c)=>En.createElement(O2,{ref:c,iconNode:t,className:Rx(`lucide-${D2(kv(r))}`,`lucide-${r}`,s),...l}));return i.displayName=kv(r),i};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P2=[["path",{d:"m7 6 5 5 5-5",key:"1lc07p"}],["path",{d:"m7 13 5 5 5-5",key:"1d48rs"}]],I2=Fi("chevrons-down",P2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z2=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Xv=Fi("compass",z2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B2=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],F2=Fi("cpu",B2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],H2=Fi("eye",G2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],k2=Fi("globe",V2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X2=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],W2=Fi("network",X2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q2=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Y2=Fi("radio",q2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j2=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],Z2=Fi("rocket",j2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Q2=Fi("shield-alert",K2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],$2=Fi("volume-2",J2);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t3=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],e3=Fi("volume-x",t3);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n3=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],i3=Fi("wifi",n3),Wv=[{id:1,title:"FIRST HUMAN CONNECTIONS",subtitle:"Synaptic Human Interfaces",description:"G.trans activates localized translation beacons in deep space. Glowing human nodes cluster as multilingual streams flow along connection vectors, forming the initial bonds of understanding.",scaleLabel:"LOCAL MATRIX SITE",nodesCount:"28 Nodes Engaged",linkIntegrity:"Sync Phase: 99.82%"},{id:2,title:"EXPANDING HUMAN NETWORK",subtitle:"Neural Comm Tunnels",description:"Thousands of users connect as network pathways multiply exponentially. Dive straight into a densely packed, rotating cyber tunnel, witnessing communication transform into a living, organic lattice.",scaleLabel:"METROPOLITAN HUB",nodesCount:"1,200 Nodes Engaged",linkIntegrity:"Throughput: 1.8 TB/s"},{id:3,title:"GLOBAL COMMUNICATION MATRIX",subtitle:"Trans-Planetary Grid Lock",description:"The digital Earth lights up as major hub cities connect. High-power quadratic 3D data arcs link New York, Tokyo, Dubai, London, and Singapore, routing thoughts across oceans instantaneously.",scaleLabel:"CONTINENTAL SYNAPSE",nodesCount:"8 Mega Hubs Synced",linkIntegrity:"Route Coverage: 99.98%"},{id:4,title:"PLANETARY EXPANSION",subtitle:"Celestial Broadcast Highways",description:"Communication expands beyond boundaries. Earth establishes high-coherence laser lines linking other planets inside the solar system, routing active translation packets to Mars, Venus, and Jupiter.",scaleLabel:"INTERPLANETARY COHORT",nodesCount:"7 Celestial Sites",linkIntegrity:"Beam Divergence: 0.04%"},{id:5,title:"GALACTIC NETWORK",subtitle:"Cosmic Warp Bridges",description:"Zooming out, the entire solar system is compressed into a singular node. Giant light-year communication highways connect the Milky Way to Andromeda, shifting languages into pure cosmic energy.",scaleLabel:"GALACTIC MATRIX",nodesCount:"2 Spiral Galaxies",linkIntegrity:"Interstellar Loss: 0.00%"},{id:6,title:"UNIVERSAL COMMUNICATION",subtitle:"Cosmic Neural Organism",description:"Every galactic coordinate is tied together into an infinite dimensional spiderweb. Trillions of links sync simultaneously. We find ourselves inside a living, conscious universe of unified understanding.",scaleLabel:"INFINITE DATA CLOUD",nodesCount:"Trillions of Paths Active",linkIntegrity:"Lattice Lock: 100.0%"},{id:7,title:"G.TRANS ASCENSION",subtitle:"The Singularity Reached",description:"The camera accelerates back through the dimensional pathways which compress and collapse into a singular entity. Earth returns to center stage, enveloped in a giant glowing celestial Torus ring.",scaleLabel:"UNIVERSAL NUCLEUS",nodesCount:"Singularity Formed",linkIntegrity:"Convergence Index: MAX"}],qv=[{f:"Tokyo",t:"London",text:"相互理解は平和を生み出します。",trans:"Mutual understanding breeds harmony.",lf:"JA",lt:"EN"},{f:"Paris",t:"New York",text:"La connexion transcende l'espace.",trans:"Connection transcends space.",lf:"FR",lt:"EN"},{f:"Dubai",t:"Sydney",text:"تواصل العقول يبني غداً أفضل.",trans:"Connecting minds builds a better tomorrow.",lf:"AR",lt:"EN"},{f:"Berlin",t:"Singapore",text:"Wir sprechen eine gemeinsame Sprache.",trans:"We speak a shared language.",lf:"DE",lt:"EN"},{f:"New York",t:"Tokyo",text:"Bringing galaxies closer together.",trans:"銀河をより近くに引き寄せる。",lf:"EN",lt:"JA"},{f:"Sydney",t:"Paris",text:"Love and language are universal.",trans:"愛と言語は普遍的です。",lf:"EN",lt:"JA"}],a3=({scrollProgress:r,onScrollSet:t,autopilot:i,onAutopilotToggle:s,fps:l,selectedCity:c,onCloseCityAlert:h})=>{const[d,m]=En.useState(!1),[p,v]=En.useState([]),S=Math.max(0,Math.min(6,Math.floor(r))),g=Wv[S],M=Math.min(100,Math.round(r/7*100)),b=()=>{if(!di.getIsInitialized())di.init(),di.playPing(880,.2),m(!0);else{const R=di.getMutedState();di.setMute(!R),m(R),R&&di.playPing(660,.1)}};return En.useEffect(()=>{const R=setInterval(()=>{const y=qv[Math.floor(Math.random()*qv.length)],x=Math.random().toString(36).substr(2,9),w=new Date().toLocaleTimeString(),N={id:x,timestamp:w,source:y.f,destination:y.t,originalText:y.text,translatedText:y.trans,languageFrom:y.lf,languageTo:y.lt};v(U=>[N,...U.slice(0,5)]),Math.random()>.45&&di.getIsInitialized()&&!di.getMutedState()&&di.playPing(1046+Math.random()*200,.02)},2800);return()=>clearInterval(R)},[]),St.jsxs("div",{id:"narrative-hud-overlay",className:"absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 md:p-8 select-none font-sans text-slate-100",children:[St.jsxs("header",{className:"w-full flex items-start justify-between pointer-events-auto",children:[St.jsxs("div",{className:"flex flex-col gap-1 items-start",children:[St.jsxs("div",{className:"flex items-center gap-2",children:[St.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-400 animate-pulse"}),St.jsx("h1",{className:"font-mono text-xl tracking-[0.25em] font-black text-white",children:"G.trans"}),St.jsx("span",{className:"font-mono text-xs opacity-70 border border-cyan-500/30 px-2 py-0.5 rounded text-cyan-400",children:"UNIVERSE v4.0"})]}),St.jsx("p",{className:"font-mono text-[9px] tracking-[0.1em] opacity-40",children:"COSMIC TRANSLATION PROTOCOL ACTIVE"})]}),St.jsxs("div",{className:"flex items-center gap-4 bg-slate-950/45 md:p-1.5 p-1 border border-white/5 backdrop-blur-md rounded-lg",children:[St.jsxs("button",{onClick:b,id:"hud-mute-btn",className:`flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-[11px] font-bold tracking-wider transition-all duration-300 ${d?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/10":"bg-slate-900/80 text-cyan-400 hover:bg-slate-800"}`,children:[d?St.jsx($2,{className:"w-3.5 h-3.5"}):St.jsx(e3,{className:"w-3.5 h-3.5"}),d?"AUDIO ONLINE":"ENABLE SYNTH"]}),St.jsxs("button",{onClick:s,id:"hud-autopilot-btn",className:`flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-[11px] font-bold tracking-wider transition-all duration-300 ${i?"bg-purple-500 text-slate-100 shadow-md shadow-purple-500/10":"bg-slate-900/80 text-purple-400 hover:bg-slate-800"}`,children:[St.jsx(Xv,{className:`w-3.5 h-3.5 ${i?"animate-spin":""}`,style:{animationDuration:"12s"}}),i?"AUTOPILOT: ON":"MANUAL CRUISE"]}),St.jsxs("div",{className:"hidden sm:flex flex-col text-[10px] text-zinc-400 tracking-wider font-mono text-right border-l border-zinc-700/50 pl-4 py-0.5 pr-2",children:[St.jsx("div",{children:"CORE CLOCK: 5.4 GHz"}),St.jsxs("div",{children:["RENDER CAP: ",l," FPS"]})]})]})]}),St.jsxs("div",{className:"flex-1 flex justify-between items-center my-4 pointer-events-none",children:[St.jsx("nav",{id:"hud-navigation-rail",className:"flex flex-col gap-4 pointer-events-auto bg-slate-950/30 backdrop-blur-sm p-4 rounded-xl border border-white/5",children:Wv.map((R,y)=>{const x=r>=y,w=S===y;return St.jsxs("button",{onClick:()=>{t(y),di.playPing(440+y*80,.08)},className:"group relative flex items-center justify-start gap-4 transition-all",children:[St.jsx("div",{className:`relative w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${w?"border-cyan-400 bg-cyan-400/20 scale-125":x?"border-cyan-500 bg-cyan-500":"border-slate-700 hover:border-slate-500"}`,children:w&&St.jsx("div",{className:"w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"})}),St.jsxs("div",{className:"hidden lg:flex flex-col items-start opacity-35 group-hover:opacity-100 transition-opacity duration-300 select-none",children:[St.jsxs("span",{className:"font-mono text-[9px] tracking-widest text-cyan-400",children:["STAGE 0",R.id]}),St.jsx("span",{className:"font-mono text-[10px] tracking-wide text-white leading-none whitespace-nowrap",children:R.title})]})]},R.id)})}),St.jsxs("div",{id:"hud-milestone-drawer",className:"hidden md:flex flex-col gap-6 w-96 self-end pointer-events-auto bg-slate-950/50 border border-cyan-500/20 backdrop-blur-md p-6 rounded-2xl relative shadow-2xl shadow-cyan-950/20 max-h-[80vh] overflow-y-auto",children:[St.jsx("div",{className:"absolute top-0 left-0 w-3 h-3 border-t border-l border-cyan-400"}),St.jsx("div",{className:"absolute top-0 right-0 w-3 h-3 border-t border-r border-cyan-400"}),St.jsx("div",{className:"absolute bottom-0 left-0 w-3 h-3 border-b border-l border-cyan-400"}),St.jsx("div",{className:"absolute bottom-0 right-0 w-3 h-3 border-b border-r border-cyan-400"}),St.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-[11px] text-zinc-400",children:[St.jsxs("span",{className:"flex items-center gap-1.5 italic text-cyan-400 animate-pulse",children:[St.jsx(Y2,{className:"w-3.5 h-3.5 text-cyan-400"})," ACTIVE BROADCAST PROTOCOL"]}),St.jsxs("span",{children:["PHASE 0",g.id," / 07"]})]}),St.jsxs("div",{className:"flex flex-col",children:[St.jsx("span",{className:"font-mono text-[10px] text-cyan-400 tracking-[0.2em] font-black",children:g.scaleLabel}),St.jsx("h2",{className:"text-xl font-bold tracking-tight text-white leading-tight mt-1",children:g.title}),St.jsx("p",{className:"font-mono text-zinc-400 text-xs mt-0.5 italic",children:g.subtitle})]}),St.jsxs("div",{className:"grid grid-cols-2 gap-3 bg-slate-900/60 p-3 rounded-lg border border-white/5 font-mono text-[10px]",children:[St.jsxs("div",{className:"flex flex-col gap-0.5",children:[St.jsx("span",{className:"text-zinc-500 text-[9px] tracking-wider uppercase",children:"COSMIC HUB INDEX"}),St.jsxs("span",{className:"text-cyan-400 font-bold flex items-center gap-1",children:[St.jsx(W2,{className:"w-3 h-3"})," ",g.nodesCount]})]}),St.jsxs("div",{className:"flex flex-col gap-0.5",children:[St.jsx("span",{className:"text-zinc-500 text-[9px] tracking-wider uppercase",children:"HARMONY INTEGRITY"}),St.jsxs("span",{className:"text-cyan-300 font-bold flex items-center gap-1",children:[St.jsx(F2,{className:"w-3 h-3"})," ",g.linkIntegrity]})]})]}),St.jsx("p",{className:"text-[13px] leading-relaxed text-zinc-300",children:g.description}),r<1&&St.jsxs("div",{className:"text-[11px] font-mono p-2 bg-slate-900/40 border border-slate-800 rounded flex gap-2 items-center text-zinc-400",children:[St.jsx(H2,{className:"w-3.5 h-3.5 text-cyan-400 animate-bounce"}),St.jsx("span",{children:"Scroll down or toggle Auto-pilot to accelerate travel."})]}),S===2&&St.jsxs("div",{className:"text-[11px] font-mono p-2 bg-cyan-950/20 border border-cyan-500/20 rounded flex gap-2 items-center text-cyan-400 animate-pulse",children:[St.jsx(Xv,{className:"w-3.5 h-3.5 text-cyan-400"}),St.jsx("span",{children:"Interactive Nodes: Click any glowing city hub to pulse translate notes."})]})]})]}),St.jsxs("footer",{className:"w-full grid grid-cols-1 md:grid-cols-3 gap-6 items-end mt-4",children:[St.jsxs("div",{className:"flex flex-col gap-2 pointer-events-auto bg-slate-950/40 p-4 border border-white/5 rounded-xl backdrop-blur-sm max-w-xs",children:[St.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-zinc-400 tracking-wider",children:[St.jsx("span",{children:"UNIVERSAL CONNECTION SYNC Progress"}),St.jsxs("span",{className:"text-cyan-400",children:[M,"%"]})]}),St.jsx("div",{className:"w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5",children:St.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-300",style:{width:`${M}%`}})})]}),St.jsxs("div",{id:"hud-live-translation-feed",className:"md:col-span-2 flex flex-col gap-2 pointer-events-auto bg-slate-950/50 backdrop-blur-md p-4 rounded-xl border border-white/5 max-h-[148px] overflow-hidden relative",children:[St.jsxs("div",{className:"flex justify-between items-center border-b border-slate-900 pb-1 font-mono text-[9px] text-zinc-400",children:[St.jsxs("span",{className:"text-cyan-400 font-bold flex items-center gap-1",children:[St.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"}),"G.TRANS LIVE MULTILINGUAL ROUTER STREAM"]}),St.jsx("span",{children:"DATA FEED ACTIVE"})]}),St.jsx("div",{id:"feed-scroller-log",className:"flex flex-col gap-1.5 overflow-hidden text-[11px] font-mono",children:p.length===0?St.jsx("div",{className:"text-[11px] text-zinc-500 italic py-2",children:"Syncing channels, waiting for galactic translation packets..."}):p.map(R=>St.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-1 gap-1 text-slate-300 hover:text-white transition-colors",children:[St.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[St.jsx("span",{className:"text-zinc-600 text-[10px]",children:R.timestamp}),St.jsxs("span",{className:"text-violet-400 font-bold",children:["[",R.source," (",R.languageFrom,")]"]}),St.jsx("span",{className:"text-zinc-500",children:"→"}),St.jsxs("span",{className:"text-cyan-400 font-bold",children:["[",R.destination," (",R.languageTo,")]"]}),St.jsxs("span",{className:"text-white italic",children:['"',R.originalText,'"']})]}),St.jsxs("div",{className:"flex items-center gap-1.5 text-green-400 font-semibold md:text-right pr-1",children:[St.jsx("span",{className:"text-slate-600 font-extrabold text-[9px] border border-slate-700 px-1 py-0.2 rounded",children:"TRANS"}),St.jsxs("span",{children:['"',R.translatedText,'"']})]})]},R.id))})]})]}),c&&St.jsxs("div",{className:"absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto bg-slate-950/95 border-2 border-cyan-400/70 p-6 rounded-2xl w-80 text-center shadow-2xl shadow-cyan-900/50 backdrop-blur-xl animate-in fade-in zoom-in duration-300",children:[St.jsx("div",{className:"absolute top-0 right-0 p-2",children:St.jsx("button",{onClick:h,className:"font-mono text-zinc-500 hover:text-white pr-2 pt-1 font-bold text-xs",children:"✕"})}),St.jsx("div",{className:"w-12 h-12 rounded-full border border-cyan-400 flex items-center justify-center mx-auto mb-3 bg-cyan-400/10",children:St.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"})}),St.jsx("h3",{className:"text-cyan-400 font-mono text-xs tracking-widest uppercase",children:"NODE LINK ESTABLISHED"}),St.jsxs("h4",{className:"text-xl font-bold tracking-wide text-white mt-1",children:[c," HUB"]}),St.jsx("p",{className:"text-xs text-zinc-400 mt-2 leading-relaxed",children:"Bi-directional connection aligned successfully. Translation packets routed with latency of <1.2ms. Universal core syncing synchronized."}),St.jsx("div",{className:"mt-4 flex gap-2",children:St.jsx("button",{onClick:h,className:"w-full py-1.5 bg-cyan-500 text-slate-950 font-mono font-bold text-xs rounded-lg hover:bg-cyan-400 transition-colors",children:"DISMISS SYNC ALERT"})})]})]})};function s3(){const[r,t]=En.useState(0),[i,s]=En.useState(!0),[l,c]=En.useState(60),[h,d]=En.useState(null),[m,p]=En.useState(!0),v=En.useRef(0),S=En.useRef(0);En.useEffect(()=>{if(!i||m)return;let R;const y=()=>{v.current+=.0016,v.current>7.05&&(v.current=0),t(x=>x+(v.current-x)*.045),R=requestAnimationFrame(y)};return R=requestAnimationFrame(y),()=>cancelAnimationFrame(R)},[i,m]),En.useEffect(()=>{if(i||m)return;let R;const y=()=>{t(x=>{const w=v.current-x;return Math.abs(w)<1e-4?v.current:x+w*.08}),R=requestAnimationFrame(y)};return R=requestAnimationFrame(y),()=>cancelAnimationFrame(R)},[i,m]),En.useEffect(()=>{if(m)return;const R=N=>{i&&s(!1),v.current=Math.max(0,Math.min(7,v.current+N.deltaY*.0018))},y=N=>{N.key==="ArrowDown"||N.key==="PageDown"?(s(!1),v.current=Math.min(7,v.current+.35)):(N.key==="ArrowUp"||N.key==="PageUp")&&(s(!1),v.current=Math.max(0,v.current-.35))},x=N=>{S.current=N.touches[0].clientY},w=N=>{const U=N.touches[0].clientY,V=S.current-U;S.current=U,i&&s(!1),v.current=Math.max(0,Math.min(7,v.current+V*.006))};return window.addEventListener("wheel",R,{passive:!0}),window.addEventListener("keydown",y),window.addEventListener("touchstart",x,{passive:!0}),window.addEventListener("touchmove",w,{passive:!0}),()=>{window.removeEventListener("wheel",R),window.removeEventListener("keydown",y),window.removeEventListener("touchstart",x),window.removeEventListener("touchmove",w)}},[i,m]);const g=()=>{di.init(),di.playPing(880,.2),p(!1)},M=R=>{s(!1),v.current=R},b=()=>{d(null)};return St.jsxs("main",{className:"w-screen h-screen overflow-hidden bg-slate-950 font-sans relative select-none",children:[St.jsx("section",{className:"absolute inset-0 z-0",children:St.jsx(w2,{scrollProgress:r,onNodeClick:R=>d(R),onFpsUpdate:R=>c(R)})}),!m&&St.jsx("section",{className:"absolute inset-0 z-10 pointer-events-none",children:St.jsx(a3,{scrollProgress:r,onScrollSet:M,autopilot:i,onAutopilotToggle:()=>s(!i),fps:l,selectedCity:h,onCloseCityAlert:b})}),m&&St.jsxs("section",{id:"splash-loading-screen",className:"absolute inset-0 z-50 bg-slate-950/95 flex flex-col justify-between items-center p-8 md:p-12 text-center select-none backdrop-blur-lg border border-cyan-500/10 animate-in fade-in duration-700",children:[St.jsxs("div",{className:"w-full flex items-center justify-between border-b border-zinc-800/60 pb-4",children:[St.jsxs("div",{className:"flex items-center gap-2",children:[St.jsx(k2,{className:"w-4 h-4 text-cyan-400 animate-pulse"}),St.jsx("span",{className:"font-mono text-xs tracking-widest text-zinc-400",children:"G.TRANS COMMUNICATIONS GLOBAL"})]}),St.jsxs("div",{className:"flex items-center gap-1.5 font-mono text-xs text-emerald-400",children:[St.jsx(i3,{className:"w-4 h-4"})," SECURE LINK INITIALIZED"]})]}),St.jsxs("div",{className:"max-w-xl flex flex-col items-center gap-6 my-auto",children:[St.jsxs("div",{className:"flex flex-col gap-1",children:[St.jsx("span",{className:"font-mono text-cyan-400 text-xs tracking-[0.4em] uppercase font-bold animate-pulse",children:"SI OF THE DAY CANDIDATE EXP"}),St.jsxs("h1",{className:"text-white font-mono font-black text-5xl md:text-6xl tracking-[0.1em] mt-2 select-none leading-none",children:["G.trans",St.jsx("span",{className:"text-cyan-400",children:"."})]}),St.jsx("p",{className:"font-mono text-[11px] tracking-[0.25em] text-zinc-500 mt-1 uppercase",children:"UNIVERSAL COMMUNICATION WEB"})]}),St.jsx("p",{className:"text-sm md:text-base text-zinc-400 leading-relaxed max-w-md",children:"Step into a living, conscious 3D scrollytelling workspace mapping neural human nets, planetary grids, and interstellar communications pipelines."}),St.jsxs("button",{onClick:g,id:"splash-enter-btn",className:"group pointer-events-auto flex items-center gap-3 px-8 py-4 bg-cyan-500 text-slate-950 font-mono font-black text-xs tracking-[0.2em] rounded-full shadow-lg shadow-cyan-500/20 hover:scale-105 hover:bg-cyan-400 active:scale-95 transition-all duration-300 pointer-events-auto",children:[St.jsx(Z2,{className:"w-4 h-4"})," ENTER DEEP SPACE MATRIX"]}),St.jsxs("div",{className:"flex flex-col gap-1 items-center mt-2",children:[St.jsx(I2,{className:"w-5 h-5 text-zinc-650 animate-bounce"}),St.jsx("span",{className:"font-mono text-[9px] text-zinc-500 uppercase tracking-widest",children:"Procedural synths trigger on activation"})]})]}),St.jsxs("footer",{className:"w-full flex flex-col md:flex-row items-center justify-between border-t border-zinc-800/60 pt-4 font-mono text-[10px] text-zinc-500 gap-2",children:[St.jsxs("div",{className:"flex items-center gap-1",children:[St.jsx(Q2,{className:"w-3.5 h-3.5"})," HTML5 WebGL / GPU Particles Ecosystem"]}),St.jsx("div",{children:"CONNECTING EVERY MIND • CONNECTING EVERY WORLD"}),St.jsx("div",{children:"EST. 2026 G.TRANS INC."})]})]})]})}Fy.createRoot(document.getElementById("root")).render(St.jsx(s3,{}));
