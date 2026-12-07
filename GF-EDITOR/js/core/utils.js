/* Core utilities shared by every module */
window.GF={};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
GF.esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
GF.enc=encodeURIComponent;GF.dec=decodeURIComponent;
GF.ext=p=>((p||"").split(".").pop()||"").toLowerCase();
GF.norm=p=>{const o=[];p.split("/").forEach(s=>{if(s==="..")o.pop();else if(s&&s!==".")o.push(s)});return o.join("/")};
GF.KIND={html:"html",htm:"html",xml:"html",svg:"html",css:"css",js:"js",mjs:"js",json:"js",ts:"js",c:"js",cpp:"js",h:"js",java:"js",php:"js",py:"py"};
GF.NAME={html:"HTML",htm:"HTML",css:"CSS",js:"JavaScript",json:"JSON",py:"Python",cpp:"C++",c:"C",java:"Java",php:"PHP",md:"Markdown",txt:"Plain Text",svg:"SVG",ts:"TypeScript"};
GF.IMG=/\.(png|jpe?g|gif|webp|ico)$/i;
GF.TXT=/\.(html?|css|js|mjs|json|md|txt|py|cpp|c|h|java|php|svg|xml|sql|ts|csv)$/i;
GF.isImg=p=>GF.IMG.test(p||"");
GF.debounce=(f,ms)=>{let h;return(...a)=>{clearTimeout(h);h=setTimeout(()=>f(...a),ms)}};
GF.toast=t=>{const e=$("#toast");e.textContent=t;e.style.display="block";clearTimeout(e.t);e.t=setTimeout(()=>e.style.display="none",2600)};
GF.badge=p=>{const k=GF.KIND[GF.ext(p)];return`<span class="ic ${k||""}">${GF.isImg(p)?"🖼":{html:"&lt;&gt;",css:"#",js:"JS",py:"PY"}[k]||"≡"}</span>`};
GF.greet=()=>{const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening"};
GF.time=()=>new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
GF.modal=(html,mount)=>{$("#mbox").innerHTML=html;$("#modal").classList.add("on");if(mount)mount($("#mbox"));const x=$("#mbox .mx");if(x)x.onclick=GF.closeModal};
GF.closeModal=()=>$("#modal").classList.remove("on");
