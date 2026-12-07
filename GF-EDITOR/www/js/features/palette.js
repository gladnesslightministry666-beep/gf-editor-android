/* Command palette (Ctrl+Shift+P) and Go to file (Ctrl+P) */
(function(){const S=GF.S,pal=$("#pal"),pi=$("#pi"),pl=$("#pl");let items=[],sel=0;
const theme=t=>()=>{GF.cfg.theme=t;GF.applyCfg();GF.saveCfg()},font=d=>()=>{GF.cfg.font=Math.min(22,Math.max(12,GF.cfg.font+d));GF.applyCfg();GF.saveCfg();GF.paint()};
const cmds=()=>[["File: New File","",()=>GF.newFile()],["File: New Folder","",()=>GF.newFolder()],["File: Open Folder…","",GF.openFolder],["File: Close Folder (back to browser workspace)","",GF.closeFolder],["File: Upload Files…","",()=>$("#fin").click()],["File: Save","Ctrl+S",()=>GF.saveAll()],["File: Download Current File","",GF.dlFile],["File: Download Project as ZIP","",GF.downloadZip],
["View: Toggle Preview","",GF.preview.toggle],["View: Run","Ctrl+Enter",()=>$("#run").click()],["View: Toggle Console","Ctrl+`",GF.panel.toggle],["View: Show Problems","",()=>GF.panel.show("probs",true)],["View: Toggle Files Sidebar","Ctrl+B",GF.toggleSide],["View: Search in All Files","Ctrl+Shift+F",GF.showSearch],["View: Clear Console","",GF.logClear],
["Edit: Find","Ctrl+F",()=>GF.findOpen()],["Edit: Replace","Ctrl+H",()=>GF.findOpen(true)],["Edit: Format Document","Shift+Alt+F",GF.formatDoc],["Edit: Toggle Comment","Ctrl+/",GF.toggleComment],
["Preferences: Toggle Auto Save","",GF.toggleAutosave],["Preferences: Toggle Auto Complete","",GF.toggleAutocomplete],["Preferences: Toggle Error Checking","",GF.toggleErrorcheck],["Preferences: Theme, Green Fire","",theme("fire")],["Preferences: Theme, Midnight","",theme("night")],["Preferences: Theme, Light","",theme("light")],["Preferences: Font Bigger","",font(1)],["Preferences: Font Smaller","",font(-1)],["Preferences: Open Settings","",GF.settingsOpen],
["Help: Take the Tour","",()=>GF.tour.start(true)],["Help: Keyboard Shortcuts","",GF.shortcuts],["Workspace: Reset to Starter Project","",GF.resetWorkspace],
...Object.keys(GF.TPL).map(n=>["Template: Add "+n,"",()=>GF.addTemplate(n)])];
function render(){const v=pi.value,cm=v.startsWith(">"),q=(cm?v.slice(1):v).trim().toLowerCase().split(/\s+/).filter(Boolean);
  const all=cm?cmds():Object.keys(S.files).map(p=>[p,S.open.includes(p)?"open":"",()=>GF.openF(p)]);
  items=all.filter(x=>q.every(w=>x[0].toLowerCase().includes(w))).slice(0,60);sel=Math.min(sel,Math.max(0,items.length-1));
  pl.innerHTML=items.map((x,i)=>`<div data-i="${i}" class="${i===sel?"on":""}"><span>${GF.esc(x[0])}</span><small>${GF.esc(x[1])}</small></div>`).join("")||'<div style="color:var(--dim)">No matches</div>'}
const close=()=>{pal.classList.remove("on")};
function pick(i){const x=items[i];if(!x)return;close();setTimeout(x[2],20)}
GF.palette=pre=>{pal.classList.add("on");pi.value=pre||"";sel=0;render();pi.focus()};
pi.addEventListener("input",()=>{sel=0;render()});
pi.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();sel=(sel+(e.key==="ArrowDown"?1:-1)+items.length)%Math.max(1,items.length);render();const o=$(".on",pl);if(o)o.scrollIntoView({block:"nearest"})}
  else if(e.key==="Enter"){e.preventDefault();pick(sel)}else if(e.key==="Escape")close()});
pl.addEventListener("click",e=>{const d=e.target.closest("[data-i]");if(d)pick(+d.dataset.i)});
pal.addEventListener("click",e=>{if(e.target===pal)close()});
$("#palBtn").onclick=()=>GF.palette(">");
})();
