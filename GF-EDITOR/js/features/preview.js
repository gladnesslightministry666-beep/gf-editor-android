/* Preview: builds your page (linking CSS/JS/images from your files), runs it safely in a sandbox, shows/hides the pane */
(function(){const S=GF.S,pv=$("#pv");let map=[];
const PRE=(`<script>(function(){var P=parent;function f(x){try{if(x instanceof Error)return x.name+": "+x.message;return typeof x==="object"&&x!==null?JSON.stringify(x,null,1):String(x)}catch(e){return String(x)}}
function s(t,a,x){P.postMessage(Object.assign({gf:1,t:t,m:[].map.call(a,f).join(" ")},x||{}),"*")}
["log","info","warn","error"].forEach(function(n){var o=console[n];console[n]=function(){s(n,arguments);o.apply(console,arguments)}});
addEventListener("error",function(e){s("err",[e.message],{l:e.lineno})});
addEventListener("unhandledrejection",function(e){s("err",[String(e.reason&&e.reason.message||e.reason)],{})});
addEventListener("message",function(e){if(e.source===P&&e.data&&e.data.gfEval){try{s("res",[(0,eval)(e.data.gfEval)])}catch(x){s("err",[x.name+": "+x.message],{})}}})})()<\/script>`).replace(/\n/g,"");
const asset=p=>{const v=S.files[p];if(v===undefined)return;if(GF.isImg(p)&&/^data:/.test(v))return v;if(/\.svg$/i.test(p))return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(v)};
GF.build=t=>{const base=t.includes("/")?t.slice(0,t.lastIndexOf("/")+1):"";
  const res=(b,r)=>/^(https?:)?\/\/|^data:|^#|^mailto:/.test(r)?undefined:asset(GF.norm(b+r));
  const get=r=>/^(https?:)?\/\//.test(r)?undefined:S.files[GF.norm(base+r)];
  let h=S.files[t];
  h=h.replace(/<script\b([^>]*)>/gi,(m,at,off,str)=>/\bsrc\s*=/.test(at)||/type\s*=\s*["'](?!module|text\/javascript)/i.test(at)?m:`${m}/*GF:${t}:${str.slice(0,off).split("\n").length}*/`);
  h=h.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi,(m,r)=>{if(!/stylesheet/i.test(m))return m;const c=get(r);if(c===undefined)return m;
    const cb=GF.norm(base+r).replace(/[^/]*$/,"");return`<style>${c.replace(/url\(["']?([^"')]+)["']?\)/g,(x,u)=>{const a=res(cb,u);return a?`url("${a}")`:x})}</style>`});
  h=h.replace(/<script\b([^>]*?)src=["']([^"']+)["']([^>]*)>\s*<\/script>/gi,(m,a,r,b)=>{const c=get(r);return c===undefined?m:`<script${a}${b}>/*GF:${GF.norm(base+r)}:1*/${c.replace(/<\/script/gi,"<\\/script")}<\/script>`});
  h=h.replace(/(\s(?:src|href|poster)=)(["'])([^"']+)\2/gi,(m,a,q,r)=>{const x=res(base,r);return x?`${a}${q}${x}${q}`:m});
  const L=h.split("\n");map=[];L.forEach((l,i)=>{const re=/\/\*GF:(.+?):(\d+)\*\//g;let m;while(m=re.exec(l))map.push({line:i+1,f:m[1],base:+m[2]})});
  return/<head[^>]*>/i.test(h)?h.replace(/<head[^>]*>/i,m=>m+PRE):/<html[^>]*>/i.test(h)?h.replace(/<html[^>]*>/i,m=>m+PRE):/^\s*<!doctype[^>]*>/i.test(h)?h.replace(/^\s*<!doctype[^>]*>/i,m=>m+PRE):PRE+h};
GF.mapLine=L=>{let m=null;map.forEach(x=>{if(x.line<=L)m=x});return m?{f:m.f,line:m.base+(L-m.line)}:null};
GF.target=()=>{const f=S.files,c=S.cur;if(c&&/\.html?$/i.test(c))return c;if(f["index.html"]!==undefined)return"index.html";return Object.keys(f).find(p=>/\.html?$/i.test(p))};
GF.run=()=>{const t=GF.target();GF.logClear();GF.ran=true;
  pv.srcdoc=t?GF.build(t):'<body style="font-family:sans-serif;padding:24px;color:#555">Create an HTML file (like index.html) to see a preview.</body>'};
GF.preview={open(){S.previewOpen=true;$("#main").classList.add("prev-open");$("#prevBtn").classList.add("on");void pv.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(GF.run))},
  close(){S.previewOpen=false;$("#main").classList.remove("prev-open");$("#prevBtn").classList.remove("on")},
  toggle(){S.previewOpen?GF.preview.close():GF.preview.open()}};
pv.addEventListener("load",()=>{pv.style.transform="translateZ(0)";requestAnimationFrame(()=>{pv.style.transform=""})});
addEventListener("message",e=>{if(e.source===pv.contentWindow&&e.data&&e.data.gf)GF.log(e.data)});
$("#prevBtn").onclick=GF.preview.toggle;$("#pcls").onclick=GF.preview.close;$("#run").onclick=()=>{GF.saveAll(true);GF.preview.open()};
$("#pnew").onclick=()=>{const t=GF.target();if(!t)return;const u=URL.createObjectURL(new Blob([GF.build(t).replace(/<script>\(function\(\)\{var P=parent[\s\S]*?<\/script>/,"")],{type:"text/html"}));window.open(u,"_blank")};
$$("[data-w]").forEach(b=>b.onclick=()=>{pv.style.maxWidth=b.dataset.w;$$("[data-w]").forEach(x=>x.classList.toggle("on",x===b))});
})();
