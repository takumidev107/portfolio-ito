import{c as i,u as l,d as a,j as s,t as n,X as m}from"./app-7ac-wdTn.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],x=i("CircleCheck",u);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],p=i("CircleX",d);function g(){const{flash:e}=l().props,[t,c]=a.useState(null);return a.useEffect(()=>{const r=e!=null&&e.success?{type:"success",message:e.success}:e!=null&&e.error?{type:"error",message:e.error}:null;if(c(r),r){const o=setTimeout(()=>c(null),3e3);return()=>clearTimeout(o)}},[e==null?void 0:e.success,e==null?void 0:e.error]),t?s.jsxs("div",{className:"fixed top-4 right-4 z-50 flex max-w-sm items-start gap-2 rounded-md border bg-white px-4 py-3 shadow-lg",role:"status",children:[t.type==="success"?s.jsx(x,{className:"mt-0.5 size-5 shrink-0 text-green-600"}):s.jsx(p,{className:"mt-0.5 size-5 shrink-0 text-rose-600"}),s.jsx("p",{className:"text-sm text-slate-800",children:t.message}),s.jsx("button",{type:"button",onClick:()=>c(null),className:"ml-2 text-slate-400 hover:text-slate-600","aria-label":n("閉じる"),children:s.jsx(m,{className:"size-4"})})]}):null}export{x as C,g as F};
