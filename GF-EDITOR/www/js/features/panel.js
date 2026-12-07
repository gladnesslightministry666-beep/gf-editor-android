/* Bottom panel: Console (logs, errors in plain English, type-and-run) and Problems */
(function(){const con=$("#con"),probs=$("#probs");let tab="con",errs=0;
const FRIENDLY=[
[/(\w[\w.$]*) is not defined/,m=>`"${m[1]}" has not been created yet. Check the spelling, or create it first with let or const.`],
[/Cannot read propert(?:y|ies) of (null|undefined) \(reading '([^']+)'\)/,m=>`You used .${m[2]} on something that is ${m[1]}. Usually the element id is wrong, or your <script> runs before the HTML. Put the <script> at the end of <body>.`],
[/Cannot set propert(?:y|ies) of (null|undefined)/,m=>`You tried to change something that is ${m[1]}. Check that the element id matches your HTML.`],
[/(\S+) is not a function/,m=>`"${m[1]}" is not a function. Check the spelling and make sure it exists.`],
[/Assignment to constant variable/,()=>"You cannot change a const. Use let if the value must change."],
[/Identifier '(\w+)' has already been declared/,m=>`"${m[1]}" is declared twice. Use a different name, or remove one let/const.`],
[/Unexpected (token|identifier|string|number|end of input)|Invalid or unexpected token|missing \)/,()=>"There is a typing mistake in your JavaScript (a missing or extra bracket, quote or comma). Check the line shown."],
[/Failed to execute '(\w+)' on 'Document'/,m=>`The browser could not run ${m[1]}. Check the value you passed in.`]];
function friendly(m){m=m.replace(/^Uncaught\s*/,"");for(const[r,f]of FRIENDLY){const x=m.match(r);if(x)return f(x)}return null}
function add(cls,html,go){const d=document.createElement("div");d.className="ln "+cls+(go?" link":"");d.innerHTML=html;if(go)d.onclick=go;con.append(d);while(con.children.length>400)con.firstChild.remove();con.scrollTop=con.scrollHeight}
GF.logClear=()=>{con.innerHTML="";errs=0;GF.panelUpdate()};
GF.log=d=>{const m=d.m;
  if(d.t==="err"){errs++;const loc=GF.mapLine&&d.l?GF.mapLine(d.l):null,why=GF.cfg.errorcheck?friendly(m):null,raw=GF.esc(m.replace(/^Uncaught\s*/,""));
    add("err",`✖ Error${loc?` in ${GF.esc(loc.f)}, line ${loc.line}`:""}${why?`<span class="why">${GF.esc(why)}</span>`:""}<small>${raw}</small>`,loc?()=>{GF.openF(loc.f);setTimeout(()=>GF.goTo(loc.line),30)}:null);GF.panel.show("con",true)}
  else if(d.t==="res")add("res","← "+GF.esc(m));
  else add(d.t==="warn"?"warn":d.t==="error"?"error":"",GF.esc(m));GF.panelUpdate()};
function renderProbs(){let h="",n=0;Object.keys(GF.problems).sort().forEach(f=>{const a=GF.problems[f]||[];if(!a.length)return;n+=a.length;h+=`<div class="g">${GF.esc(f)}</div>`;
  a.forEach(p=>h+=`<div class="p ${p.sev}" data-f="${GF.enc(f)}" data-l="${p.line}">${GF.esc(p.msg)} <small style="color:var(--dim)">line ${p.line}</small></div>`)});
  probs.innerHTML=h||(GF.cfg.errorcheck?'<div class="empty">No problems found in your files. Nice work! ✅</div>':'<div class="empty">Error checking is OFF. Turn it on in Settings ⚙ to be told what is wrong with your code.</div>')}
GF.panelUpdate=()=>{let e=0,w=0;Object.values(GF.problems).forEach(a=>a.forEach(p=>p.sev==="error"?e++:w++));
  $("#sprob").innerHTML=GF.cfg.errorcheck?`✖ ${e} &nbsp;⚠ ${w}`:"Checks off";const b=$("#pbadge");b.hidden=!(e+w);b.textContent=e+w;renderProbs()};
probs.addEventListener("click",ev=>{const p=ev.target.closest(".p");if(!p)return;GF.openF(GF.dec(p.dataset.f));setTimeout(()=>GF.goTo(+p.dataset.l),30)});
GF.panel={show(t,quiet){tab=t||tab;document.body.classList.add("panel");$$(".ptabs button[data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===tab));
    con.hidden=tab!=="con";probs.hidden=tab!=="probs";$("#cin").style.display=tab==="con"?"flex":"none";if(!quiet&&tab==="con")$("#ci").focus()},
  toggle(){document.body.classList.contains("panel")?document.body.classList.remove("panel"):GF.panel.show()},
  hide(){document.body.classList.remove("panel")}};
$$(".ptabs button[data-t]").forEach(b=>b.onclick=()=>GF.panel.show(b.dataset.t,true));
$("#cclr").onclick=GF.logClear;$("#cx").onclick=GF.panel.hide;$("#scon").onclick=GF.panel.toggle;
$("#sprob").onclick=()=>{document.body.classList.contains("panel")&&tab==="probs"?GF.panel.hide():GF.panel.show("probs",true)};
$("#ci").addEventListener("keydown",e=>{if(e.key!=="Enter")return;const v=e.target.value.trim();if(!v)return;e.target.value="";add("cmd","› "+GF.esc(v));
  if(!GF.ran){GF.toast("Press ▶ Run first, then try commands here");return}const w=$("#pv").contentWindow;if(w)w.postMessage({gfEval:v},"*")});
})();
