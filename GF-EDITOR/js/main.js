/* Start-up and wiring: shortcuts, auto save, quick keys, greeting */
(function(){const S=GF.S,cfg=GF.cfg,body=document.body;
GF.setView=v=>{$("#side").dataset.v=v;$$("#act button[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));body.classList.remove("noside")};
GF.toggleSide=()=>innerWidth<=800?body.classList.toggle("menu"):body.classList.toggle("noside");
$$("#act button[data-v]").forEach(b=>b.onclick=()=>{if(!body.classList.contains("noside")&&$("#side").dataset.v===b.dataset.v)body.classList.add("noside");else GF.setView(b.dataset.v)});
$("#burger").onclick=()=>body.classList.toggle("menu");
$("#setBtn").onclick=$("#setTop").onclick=GF.settingsOpen;$("#helpBtn").onclick=$("#w4").onclick=()=>GF.tour.start();
$("#asave").onclick=GF.toggleAutosave;
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")GF.closeModal()});
/* auto save pipeline */
const lintD=GF.debounce(()=>GF.lint.run(S.cur),500),saveD=GF.debounce(()=>{if(!cfg.autosave)return;if(GF.persist(false,!!S.root)&&!S.dirH){S.dirty.clear();GF.tabs()}GF.setSaved()},500),
 runD=GF.debounce(()=>{if(S.previewOpen)GF.run()},700),diskD=GF.debounce(()=>{if(cfg.autosave&&S.dirH)[...S.dirty].forEach(p=>GF.writeDisk(p))},1200);
GF.afterEdit=()=>{GF.tabs();GF.setSaved();lintD();saveD();runD();diskD()};
/* quick keys for phones */
const QK=["Tab","<",">","/","{","}","(",")","[","]",'"',"'",";","=",":","#","$"],PAIR={"(":")","[":"]","{":"}",'"':'"',"'":"'"};
$("#qk").innerHTML=QK.map(k=>`<button type="button" aria-label="Insert ${k}">${k}</button>`).join("");
$("#qk").addEventListener("pointerdown",e=>e.preventDefault());
$("#qk").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!S.cur||GF.ta.disabled)return;const k=b.textContent;
  if(k==="Tab")return GF.tabKey();if(cfg.autoclose&&PAIR[k]){GF.ins(k+PAIR[k]);GF.sel(GF.ta.selectionStart-1)}else GF.ins(k)});
/* keyboard shortcuts */
document.addEventListener("keydown",e=>{const c=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
  if((c&&e.shiftKey&&k==="p")||e.key==="F1"){e.preventDefault();GF.palette(">")}
  else if(c&&!e.shiftKey&&!e.altKey&&k==="p"){e.preventDefault();GF.palette("")}
  else if(c&&k==="s"){e.preventDefault();GF.saveAll()}
  else if(c&&e.key==="Enter"){e.preventDefault();$("#run").click()}
  else if(c&&k==="b"){e.preventDefault();GF.toggleSide()}
  else if(c&&e.key==="`"){e.preventDefault();GF.panel.toggle()}
  else if(c&&e.shiftKey&&k==="f"){e.preventDefault();GF.showSearch()}
  else if(c&&!e.shiftKey&&k==="f"){e.preventDefault();GF.findOpen()}
  else if(c&&k==="h"){e.preventDefault();GF.findOpen(true)}
  else if(e.shiftKey&&e.altKey&&e.code==="KeyF"){e.preventDefault();GF.formatDoc()}
  else if(e.key==="Escape"){GF.closeModal();$("#pal").classList.remove("on")}});
document.addEventListener("visibilitychange",()=>{if(document.hidden){GF.persist();if(S.dirH&&cfg.autosave)GF.saveAll(true)}});
addEventListener("beforeunload",e=>{if(S.dirty.size&&(!cfg.autosave||S.dirH)){e.preventDefault();e.returnValue=""}});
/* welcome screen rain */
let rt;GF.refreshGreeting=()=>{$("#wh").textContent=GF.greet()+(cfg.name?", "+cfg.name:"")+"! 👋"};
GF.rain=()=>{clearInterval(rt);GF.refreshGreeting();const c=$("#rain");if(S.cur||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const col=getComputedStyle(document.documentElement).getPropertyValue("--green").trim()||"#3ddc3c",x=c.getContext("2d");c.width=c.offsetWidth;c.height=c.offsetHeight;const cols=Math.ceil(c.width/16),y=Array(cols).fill(0).map(()=>Math.random()*50),ch="01{}<>/;=";
  rt=setInterval(()=>{x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.12)";x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation="source-over";x.fillStyle=col;x.font="14px monospace";
    y.forEach((v,i)=>{x.fillText(ch[Math.random()*ch.length|0],i*16,v*16);y[i]=v*16>c.height&&Math.random()>.97?0:v+1})},70)};
/* go */
GF.applyCfg();GF.show();GF.lint.all();GF.setSaved();GF.panel.show("con",true);if(innerWidth<=800)GF.panel.hide();
if(!cfg.toured)setTimeout(()=>GF.tour.start(),600);
else if(GF.returning)GF.toast(GF.greet()+(cfg.name?", "+cfg.name:"")+"! Welcome back. Your work was restored.");
})();
