(function(h,d){typeof exports=="object"&&typeof module<"u"?d(exports,require("react"),require("lucide-react")):typeof define=="function"&&define.amd?define(["exports","react","lucide-react"],d):(h=typeof globalThis<"u"?globalThis:h||self,d(h.MytCreativeUI={},h.React,h.lucideReact))})(this,(function(h,d,A){"use strict";var E={exports:{}},w={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O;function V(){if(O)return w;O=1;var l=Symbol.for("react.transitional.element"),b=Symbol.for("react.fragment");function g(m,i,c){var p=null;if(c!==void 0&&(p=""+c),i.key!==void 0&&(p=""+i.key),"key"in i){c={};for(var u in i)u!=="key"&&(c[u]=i[u])}else c=i;return i=c.ref,{$$typeof:l,type:m,key:p,ref:i!==void 0?i:null,props:c}}return w.Fragment=b,w.jsx=g,w.jsxs=g,w}var _={};/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C;function G(){return C||(C=1,process.env.NODE_ENV!=="production"&&(function(){function l(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case Z:return"Profiler";case H:return"StrictMode";case te:return"Suspense";case re:return"SuspenseList";case ae:return"Activity"}if(typeof e=="object")switch(typeof e.tag=="number"&&console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),e.$$typeof){case q:return"Portal";case K:return e.displayName||"Context";case Q:return(e._context.displayName||"Context")+".Consumer";case ee:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ne:return t=e.displayName||null,t!==null?t:l(e.type)||"Memo";case j:t=e._payload,e=e._init;try{return l(e(t))}catch{}}return null}function b(e){return""+e}function g(e){try{b(e);var t=!1}catch{t=!0}if(t){t=console;var r=t.error,o=typeof Symbol=="function"&&Symbol.toStringTag&&e[Symbol.toStringTag]||e.constructor.name||"Object";return r.call(t,"The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",o),b(e)}}function m(e){if(e===T)return"<>";if(typeof e=="object"&&e!==null&&e.$$typeof===j)return"<...>";try{var t=l(e);return t?"<"+t+">":"<...>"}catch{return"<...>"}}function i(){var e=y.A;return e===null?null:e.getOwner()}function c(){return Error("react-stack-top-frame")}function p(e){if(M.call(e,"key")){var t=Object.getOwnPropertyDescriptor(e,"key").get;if(t&&t.isReactWarning)return!1}return e.key!==void 0}function u(e,t){function r(){z||(z=!0,console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",t))}r.isReactWarning=!0,Object.defineProperty(e,"key",{get:r,configurable:!0})}function a(){var e=l(this.type);return U[e]||(U[e]=!0,console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")),e=this.props.ref,e!==void 0?e:null}function f(e,t,r,o,k,N){var s=r.ref;return e={$$typeof:F,type:e,key:t,props:r,_owner:o},(s!==void 0?s:null)!==null?Object.defineProperty(e,"ref",{enumerable:!1,get:a}):Object.defineProperty(e,"ref",{enumerable:!1,value:null}),e._store={},Object.defineProperty(e._store,"validated",{configurable:!1,enumerable:!1,writable:!0,value:0}),Object.defineProperty(e,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.defineProperty(e,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:k}),Object.defineProperty(e,"_debugTask",{configurable:!1,enumerable:!1,writable:!0,value:N}),Object.freeze&&(Object.freeze(e.props),Object.freeze(e)),e}function I(e,t,r,o,k,N){var s=t.children;if(s!==void 0)if(o)if(se(s)){for(o=0;o<s.length;o++)D(s[o]);Object.freeze&&Object.freeze(s)}else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");else D(s);if(M.call(t,"key")){s=l(e);var v=Object.keys(t).filter(function(le){return le!=="key"});o=0<v.length?"{key: someKey, "+v.join(": ..., ")+": ...}":"{key: someKey}",J[s+o]||(v=0<v.length?"{"+v.join(": ..., ")+": ...}":"{}",console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,o,s,v,s),J[s+o]=!0)}if(s=null,r!==void 0&&(g(r),s=""+r),p(t)&&(g(t.key),s=""+t.key),"key"in t){r={};for(var P in t)P!=="key"&&(r[P]=t[P])}else r=t;return s&&u(r,typeof e=="function"?e.displayName||e.name||"Unknown":e),f(e,s,r,i(),k,N)}function D(e){L(e)?e._store&&(e._store.validated=1):typeof e=="object"&&e!==null&&e.$$typeof===j&&(e._payload.status==="fulfilled"?L(e._payload.value)&&e._payload.value._store&&(e._payload.value._store.validated=1):e._store&&(e._store.validated=1))}function L(e){return typeof e=="object"&&e!==null&&e.$$typeof===F}var R=d,F=Symbol.for("react.transitional.element"),q=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),Z=Symbol.for("react.profiler"),Q=Symbol.for("react.consumer"),K=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),ae=Symbol.for("react.activity"),oe=Symbol.for("react.client.reference"),y=R.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=Object.prototype.hasOwnProperty,se=Array.isArray,S=console.createTask?console.createTask:function(){return null};R={react_stack_bottom_frame:function(e){return e()}};var z,U={},W=R.react_stack_bottom_frame.bind(R,c)(),$=S(m(c)),J={};_.Fragment=T,_.jsx=function(e,t,r){var o=1e4>y.recentlyCreatedOwnerStacks++;return I(e,t,r,!1,o?Error("react-stack-top-frame"):W,o?S(m(e)):$)},_.jsxs=function(e,t,r){var o=1e4>y.recentlyCreatedOwnerStacks++;return I(e,t,r,!0,o?Error("react-stack-top-frame"):W,o?S(m(e)):$)}})()),_}var Y;function X(){return Y||(Y=1,process.env.NODE_ENV==="production"?E.exports=V():E.exports=G()),E.exports}var n=X();const x=[{id:1,image_url:"/slide-1.jpg",headline:"Transform Your Digital Presence",subheadline:"Build stunning, responsive websites that convert visitors into customers",cta_text:"Get Started"},{id:2,image_url:"/slide-2.jpg",headline:"Empower Your Team with Digital Skills",subheadline:"Professional training programs designed to bridge the digital gap",cta_text:"Learn More"},{id:3,image_url:"/slide-3.jpg",headline:"Custom Solutions for Modern Businesses",subheadline:"Tailored web applications that solve real business challenges",cta_text:"View Portfolio"},{id:4,image_url:"/slide-4.jpg",headline:"Partner with Excellence",subheadline:"Join leading organizations who trust us with their digital transformation",cta_text:"Contact Us"}],B=()=>{const[l,b]=d.useState(0),[g,m]=d.useState("next"),i=d.useCallback(()=>{m("next"),b(a=>(a+1)%x.length)},[]),c=d.useCallback(()=>{m("prev"),b(a=>a===0?x.length-1:a-1)},[]),p=d.useCallback(a=>{m(a>l?"next":"prev"),b(a)},[l]);d.useEffect(()=>{const a=setInterval(()=>{i()},5e3);return()=>clearInterval(a)},[l,i]),d.useEffect(()=>{const a=f=>{f.key==="ArrowLeft"&&c(),f.key==="ArrowRight"&&i()};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[i,c]);const u=x[l];return n.jsxs("div",{className:"relative w-full h-screen overflow-hidden bg-gray-900",children:[n.jsx("div",{className:"absolute inset-0 w-full h-full",children:x.map((a,f)=>n.jsx("div",{className:`
              absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out
              ${f===l?"opacity-100":"opacity-0"}
            `,style:{backgroundImage:`url(${a.image_url})`,backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"},"aria-hidden":f!==l,children:n.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"})},a.id))}),n.jsx("div",{className:"relative z-10 flex items-center h-full",children:n.jsx("div",{className:"container mx-auto px-4 sm:px-6 lg:px-8",children:n.jsx("div",{className:"max-w-3xl mx-auto md:mx-0",children:n.jsxs("div",{className:`
                animate-in fade-in slide-in-from-${g==="next"?"right":"left"}-8
                duration-700
              `,children:[n.jsx("h1",{className:"text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-2xl",children:u.headline}),n.jsx("p",{className:"text-lg sm:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 lg:mb-10 leading-relaxed drop-shadow-lg max-w-2xl",children:u.subheadline}),n.jsx("button",{className:`
                  w-full sm:w-auto
                  px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-5
                  bg-white text-gray-900
                  font-semibold text-base sm:text-lg lg:text-xl
                  rounded-lg
                  shadow-2xl
                  hover:bg-white hover:text-gray-900 hover:scale-105
                  active:scale-95
                  transition-all duration-300
                  focus:outline-none focus:ring-4 focus:ring-white/50
                `,onClick:()=>{console.log(`CTA clicked: ${u.cta_text}`)},"aria-label":`${u.cta_text} - ${u.headline}`,children:u.cta_text})]},u.id)})})}),n.jsx("button",{onClick:c,className:`
          absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-20
          bg-white/20 hover:bg-white/30 backdrop-blur-sm
          text-white
          rounded-full p-2 sm:p-3 md:p-4
          shadow-lg hover:shadow-xl
          transition-all duration-200
          hover:scale-110 active:scale-95
          focus:outline-none focus:ring-4 focus:ring-white/50
        `,"aria-label":"Previous slide",children:n.jsx(A.ChevronLeft,{className:"w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8"})}),n.jsx("button",{onClick:i,className:`
          absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-20
          bg-white/20 hover:bg-white/30 backdrop-blur-sm
          text-white
          rounded-full p-2 sm:p-3 md:p-4
          shadow-lg hover:shadow-xl
          transition-all duration-200
          hover:scale-110 active:scale-95
          focus:outline-none focus:ring-4 focus:ring-white/50
        `,"aria-label":"Next slide",children:n.jsx(A.ChevronRight,{className:"w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8"})}),n.jsx("div",{className:"absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20",children:n.jsx("div",{className:"flex items-center gap-2 sm:gap-3",children:x.map((a,f)=>n.jsx("button",{onClick:()=>p(f),className:`
                rounded-full transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-white/50
                ${f===l?"w-3 h-3 sm:w-4 sm:h-4 bg-white scale-125 shadow-lg":"w-2 h-2 sm:w-3 sm:h-3 bg-white/50 hover:bg-white/70 hover:scale-110"}
              `,"aria-label":`Go to slide ${f+1}: ${a.headline}`,"aria-current":f===l},a.id))})}),n.jsx("div",{className:"hidden sm:block absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 z-20",children:n.jsxs("div",{className:"bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-sm sm:text-base font-semibold shadow-lg",children:[l+1," / ",x.length]})})]})};h.FullPageSlider=B,Object.defineProperty(h,Symbol.toStringTag,{value:"Module"})}));
