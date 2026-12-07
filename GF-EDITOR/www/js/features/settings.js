/* Settings screen, keyboard shortcuts help, templates, reset */
(function(){const S=GF.S,cfg=GF.cfg;
const flip=(k,label)=>()=>{cfg[k]=!cfg[k];GF.saveCfg();if(k==="errorcheck"){GF.lint.all();GF.paint()}if(k==="autocomplete"&&GF.ac)GF.ac.close();GF.toast(label+" is "+(cfg[k]?"ON":"OFF"))};
GF.toggleAutocomplete=flip("autocomplete","Auto Complete");GF.toggleErrorcheck=flip("errorcheck","Error Checking");
GF.toggleAutosave=()=>{cfg.autosave=!cfg.autosave;GF.saveCfg();if(cfg.autosave)GF.saveAll(true);GF.setSaved();GF.toast("Auto Save is "+(cfg.autosave?"ON":"OFF"))};
GF.addTemplate=n=>{const t=GF.TPL[n];if(!t)return;let first;Object.keys(t).forEach(p=>{let q=p;while(q in S.files)q="copy-"+q;S.files[q]=t[p];first=first||q;S.dirty.add(q)});
  GF.persist();GF.openF(first);GF.lint.all();GF.toast(n+" template added")};
GF.resetWorkspace=()=>{if(!confirm("Reset everything to the starter project? Your current files in this browser will be removed."))return;
  S.files={...GF.START};S.open=["index.html"];S.cur="index.html";S.dirty.clear();S.dirH=null;S.root="";S.others=new Set();S.dirs=new Set(["css","js"]);S.sel="";GF.show();GF.lint.all();GF.logClear();GF.closeModal();GF.toast("Workspace reset")};
GF.shortcuts=()=>GF.modal(`<h2>Keyboard shortcuts <button class="mx" aria-label="Close">✕</button></h2><table class="keys">${[
["Ctrl+S","Save"],["Ctrl+Enter","Run and show preview"],["Ctrl+P","Go to file"],["Ctrl+Shift+P","Command palette"],["Ctrl+F / Ctrl+H","Find / Replace"],["Ctrl+Shift+F","Search all files"],["Ctrl+B","Show or hide files"],["Ctrl+`","Show or hide console"],["Ctrl+/","Comment or uncomment"],["Alt+↑ / Alt+↓","Move line"],["Shift+Alt+↓","Copy line"],["Ctrl+Shift+K","Delete line"],["Shift+Alt+F","Format document"],["↑ ↓ Enter / Tab","Choose a suggestion"],["Esc","Close suggestions"],["Tab","Indent or expand shortcut (try ! in HTML)"],["Ctrl+Z / Ctrl+Y","Undo / Redo"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`);
const COLORS=[["Green","#3ddc3c"],["Purple","#a855f7"],["Blue","#3b82f6"],["Cyan","#06b6d4"],["Orange","#ff7a3d"],["Pink","#ec4899"],["Red","#ef4444"],["Gold","#f5c842"]];
const tg=(id,title,sub,on)=>`<div class="fld"><label for="${id}"><b>${title}</b><small>${sub}</small></label><input type="checkbox" class="tg" id="${id}" role="switch"${on?" checked":""}></div>`;
GF.settingsOpen=()=>GF.modal(`<h2>⚙ Settings <button class="mx" aria-label="Close">✕</button></h2>
<h4>Appearance</h4>
<div class="fld"><label for="s-theme">Theme</label><select id="s-theme"><option value="fire">Green Fire (dark)</option><option value="night">Midnight (dark)</option><option value="light">Light</option></select></div>
<div class="fld" style="display:block"><label>Theme colour <small>Pick any colour you like. It changes buttons, highlights and the bottom bar.</small></label>
 <div class="swatches" id="s-sw">${COLORS.map(c=>`<button class="swatch" data-c="${c[1]}" style="background:${c[1]}" aria-label="${c[0]}" title="${c[0]}"></button>`).join("")}<input type="color" id="s-col" aria-label="Choose any colour" title="Any colour"><button class="btn" id="s-def">Default</button></div></div>
<div class="fld"><label for="s-font">Font size</label><input type="range" id="s-font" min="12" max="22"><span id="s-fv"></span></div>
<h4>Coding help</h4>
${tg("s-ac","Auto Complete","Shows a list of suggestions as you type. Tap one to finish the word.",cfg.autocomplete)}
${tg("s-er","Error Checking","Tells you what is wrong with your code: red line numbers, the Problems tab, and errors explained in plain English.",cfg.errorcheck)}
${tg("s-cl","Auto-close brackets","Types the closing ( [ { and quotes for you.",cfg.autoclose)}
<div class="fld"><label for="s-tab">Tab size</label><select id="s-tab"><option>2</option><option>4</option></select></div>
<h4>Saving</h4>
${tg("s-as","Auto Save","Saves your work by itself while you type, so it is waiting when you come back.",cfg.autosave)}
<h4>You</h4>
<div class="fld"><label for="s-name">Your name</label><input id="s-name" maxlength="30" value="${GF.esc(cfg.name)}"></div>
<div class="fld" style="flex-wrap:wrap"><button class="btn" id="s-tour">Replay tour</button><button class="btn" id="s-keys">Keyboard shortcuts</button><button class="btn" id="s-reset">Reset workspace</button></div>`,m=>{
  const g=id=>$("#"+id,m),ap=()=>{GF.applyCfg();GF.saveCfg();GF.paint();mark()};
  const mark=()=>{$$(".swatch",m).forEach(b=>b.classList.toggle("on",cfg.accent.toLowerCase()===b.dataset.c));if(/^#/.test(cfg.accent))g("s-col").value=cfg.accent};
  g("s-theme").value=cfg.theme;g("s-font").value=cfg.font;g("s-fv").textContent=cfg.font+"px";g("s-tab").value=cfg.tab;mark();
  g("s-theme").onchange=e=>{cfg.theme=e.target.value;ap()};
  g("s-sw").onclick=e=>{const b=e.target.closest(".swatch");if(b){cfg.accent=b.dataset.c;ap()}};
  g("s-col").oninput=e=>{cfg.accent=e.target.value;ap()};g("s-def").onclick=()=>{cfg.accent="";ap()};
  g("s-font").oninput=e=>{cfg.font=+e.target.value;g("s-fv").textContent=cfg.font+"px";ap()};g("s-tab").onchange=e=>{cfg.tab=+e.target.value;ap()};
  g("s-ac").onchange=e=>{cfg.autocomplete=e.target.checked;GF.saveCfg();if(GF.ac)GF.ac.close()};
  g("s-er").onchange=e=>{cfg.errorcheck=e.target.checked;GF.saveCfg();GF.lint.all();GF.paint()};
  g("s-cl").onchange=e=>{cfg.autoclose=e.target.checked;GF.saveCfg()};
  g("s-as").onchange=e=>{if(e.target.checked!==cfg.autosave)GF.toggleAutosave()};
  g("s-name").oninput=e=>{cfg.name=e.target.value.trim();GF.saveCfg();GF.refreshGreeting&&GF.refreshGreeting()};
  g("s-tour").onclick=()=>{GF.closeModal();GF.tour.start()};g("s-keys").onclick=GF.shortcuts;g("s-reset").onclick=GF.resetWorkspace});
})();
