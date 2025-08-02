import{r as c,a as I}from"./react-vendor-D2S_cZm5.js";import{R as q,D as M,a as z}from"./radix-toolkit-BrBzfjDq.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const d of a.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function x(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(r){if(r.ep)return;r.ep=!0;const a=x(r);fetch(r.href,a)}})();var $={exports:{}},b={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F=c,U=Symbol.for("react.element"),W=Symbol.for("react.fragment"),B=Object.prototype.hasOwnProperty,V=F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,H={key:!0,ref:!0,__self:!0,__source:!0};function O(n,s,x){var o,r={},a=null,d=null;x!==void 0&&(a=""+x),s.key!==void 0&&(a=""+s.key),s.ref!==void 0&&(d=s.ref);for(o in s)B.call(s,o)&&!H.hasOwnProperty(o)&&(r[o]=s[o]);if(n&&n.defaultProps)for(o in s=n.defaultProps,s)r[o]===void 0&&(r[o]=s[o]);return{$$typeof:U,type:n,key:a,ref:d,props:r,_owner:V.current}}b.Fragment=W;b.jsx=O;b.jsxs=O;$.exports=b;var e=$.exports,S,R=I;S=R.createRoot,R.hydrateRoot;/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var K={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),E=(n,s)=>{const x=c.forwardRef(({color:o="currentColor",size:r=24,strokeWidth:a=2,absoluteStrokeWidth:d,className:g="",children:u,...f},h)=>c.createElement("svg",{ref:h,...K,width:r,height:r,stroke:o,strokeWidth:d?Number(a)*24/Number(r):a,className:["lucide",`lucide-${X(n)}`,g].join(" "),...f},[...s.map(([v,w])=>c.createElement(v,w)),...Array.isArray(u)?u:[u]]));return x.displayName=`${n}`,x};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=E("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=E("Loader2",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=E("XCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);function Z(){const[n,s]=c.useState(null),[x,o]=c.useState([]),[r,a]=c.useState(!0),[d,g]=c.useState(null),[u,f]=c.useState(null),[h,v]=c.useState(!1),[w,P]=c.useState([]),j=async()=>{try{a(!0),g(null);const t=await fetch("/api/pending_cashouts",{headers:{Accept:"application/json","Cache-Control":"no-cache"}});if(!t.ok)throw new Error(`HTTP error! status: ${t.status}`);const i=await t.json();if(!Array.isArray(i))throw new Error("Invalid data format received from API");o(i)}catch(t){console.error("Error loading pending cashouts:",t),g("Failed to load pending cashouts. Please try again later.")}finally{a(!1)}};c.useEffect(()=>{(()=>{const m=q({dAppDefinitionAddress:"account_rdx12yszc3rh4yq3h9syvg5uv4ennzg8ujkmtaptc4r3a9npe6wgzwn7ar",networkId:z.Mainnet,applicationName:"Corvax Admin",applicationVersion:"1.0.0"});m.walletApi.setRequestData(M.accounts().exactly(1));const l=m.walletApi.walletData$.subscribe({next:p=>{const N=!!p.accounts?.length;v(N),s(m.walletApi),P(N?p.accounts.map(_=>_.address):[])},error:p=>console.error("Wallet data error:",p)});j();const y=setInterval(j,3e4);return()=>{l.unsubscribe(),clearInterval(y),m.destroy()}})()},[]);const k=async(t,i,m)=>{try{const l=await fetch(`/api/update_cashout_status/${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:i,tx_hash:m})});if(!l.ok)throw new Error(`Failed to update cashout status (${l.status})`);return o(y=>y.map(p=>p.id===t?{...p,status:i,tx_hash:m}:p)),!0}catch(l){throw console.error("Error updating cashout status:",l),l}},D=async(t,i,m)=>{if(!n||!h||!w.length){alert("Wallet not connected!");return}try{f(t);const y=i/50,p="resource_rdx1th04p2c55884yytgj0e8nq79ze9wjnvu4rpg9d7nh3t698cxdt0cr9",_=`
CALL_METHOD
  Address("${w[0]}")
  "withdraw"
  Address("${p}")
  Decimal("${y}");
      
TAKE_FROM_WORKTOP
  Address("${p}")
  Decimal("${y}")
  Bucket("cvx_tokens");
      
CALL_METHOD
  Address("${m}")
  "try_deposit_or_abort"
  Bucket("cvx_tokens")
  None;
      `.trim().replace(/\n\s+/g,`
`),A=await n.sendTransaction({transactionManifest:_,version:1,message:`Processing cashout #${t}`});if(A.isErr())throw new Error(A.error.message);const T=A.value.transactionIntentHash;await k(t,"approved",T),await j(),alert(`Successfully processed cashout #${t}`)}catch(l){console.error("Transaction error:",l),alert(l instanceof Error?l.message:"Transaction failed")}finally{f(null)}},L=async t=>{if(!h){alert("Please connect your wallet first!");return}try{f(t),confirm("Are you sure you want to reject this cashout request?")&&(await k(t,"rejected"),await j(),alert(`Cashout #${t} rejected`))}catch(i){console.error("Error rejecting cashout:",i),alert(i instanceof Error?i.message:"Rejection failed")}finally{f(null)}};return e.jsx("div",{className:"bg-gradient-to-b from-gray-900 to-gray-800 text-white min-h-screen",children:e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent",children:"Corvax Admin Panel"}),e.jsx("p",{className:"text-gray-400 mt-2",children:"Manage pending cashout requests"})]}),e.jsxs("div",{className:"flex items-center gap-4 w-full sm:w-auto",children:[e.jsx("div",{className:`px-4 py-2 rounded-full ${h?"bg-green-500/20 text-green-400":"bg-red-500/20 text-red-400"}`,children:h?"Wallet Connected":"Wallet Disconnected"}),e.jsx("radix-connect-button",{})]})]}),d&&e.jsxs("div",{className:"bg-red-900/50 border border-red-500 text-red-200 p-4 rounded-lg mb-6",children:[e.jsx("p",{className:"font-medium",children:"Error"}),e.jsx("p",{className:"text-sm opacity-90",children:d})]}),e.jsx("div",{className:"bg-gray-800/50 rounded-xl shadow-xl overflow-hidden border border-gray-700",children:r?e.jsx("div",{className:"flex items-center justify-center p-12",children:e.jsx(C,{className:"w-8 h-8 animate-spin text-blue-400"})}):e.jsx("div",{className:"overflow-x-auto relative",children:e.jsxs("table",{className:"w-full",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gray-900/50",children:[e.jsx("th",{className:"px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap",children:"ID"}),e.jsx("th",{className:"px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap",children:"User"}),e.jsx("th",{className:"px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap",children:"TCorvax"}),e.jsx("th",{className:"px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap",children:"CVX"}),e.jsx("th",{className:"px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap",children:"Address"}),e.jsx("th",{className:"px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap",children:"Status"}),e.jsx("th",{className:"px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap sticky right-0 bg-gray-900/50",children:"Actions"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-800",children:x.map(t=>e.jsxs("tr",{className:"hover:bg-gray-900/30 transition-colors",children:[e.jsx("td",{className:"px-6 py-4 text-sm whitespace-nowrap",children:t.id}),e.jsx("td",{className:"px-6 py-4 text-sm whitespace-nowrap",children:t.user_id}),e.jsx("td",{className:"px-6 py-4 text-sm whitespace-nowrap",children:t.tcorvax_amount}),e.jsx("td",{className:"px-6 py-4 text-sm whitespace-nowrap",children:(t.tcorvax_amount/50).toFixed(2)}),e.jsx("td",{className:"px-6 py-4 text-sm font-mono text-gray-400 max-w-[200px] truncate",children:t.cvx_address}),e.jsx("td",{className:"px-6 py-4 whitespace-nowrap",children:e.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-medium ${t.status==="pending"?"bg-yellow-400/20 text-yellow-300":t.status==="approved"?"bg-green-500/20 text-green-300":"bg-red-500/20 text-red-300"}`,children:t.status})}),e.jsx("td",{className:"px-6 py-4 whitespace-nowrap sticky right-0 bg-gray-900/50",children:t.status==="pending"&&e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>D(t.id,t.tcorvax_amount,t.cvx_address),disabled:u===t.id||!h,className:`
                                px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2
                                ${u===t.id?"bg-blue-500/50 cursor-wait":h?"bg-green-500 hover:bg-green-600 active:bg-green-700":"bg-gray-700 cursor-not-allowed opacity-50"}
                                transition-colors
                              `,children:u===t.id?e.jsxs("span",{className:"flex items-center gap-2",children:[e.jsx(C,{className:"w-4 h-4 animate-spin"}),"Processing..."]}):e.jsxs(e.Fragment,{children:[e.jsx(J,{className:"w-4 h-4"}),"Approve"]})}),e.jsx("button",{onClick:()=>L(t.id),disabled:u===t.id||!h,className:`
                                px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2
                                ${u===t.id?"bg-red-500/50 cursor-wait":h?"bg-red-500 hover:bg-red-600 active:bg-red-700":"bg-gray-700 cursor-not-allowed opacity-50"}
                                transition-colors
                              `,children:u===t.id?e.jsxs("span",{className:"flex items-center gap-2",children:[e.jsx(C,{className:"w-4 h-4 animate-spin"}),"Processing..."]}):e.jsxs(e.Fragment,{children:[e.jsx(Y,{className:"w-4 h-4"}),"Reject"]})})]})})]},t.id))})]})})})]})})}crypto.randomUUID||(crypto.randomUUID=function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,n=>{const s=crypto.getRandomValues(new Uint8Array(1))[0]&15;return(n==="x"?s:s&3|8).toString(16)})});S(document.getElementById("root")).render(e.jsx(c.StrictMode,{children:e.jsx(Z,{})}));
