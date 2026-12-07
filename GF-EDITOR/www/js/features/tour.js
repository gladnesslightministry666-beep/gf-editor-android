/* Friendly first-time welcome: greets you, then shows each feature step by step */
(function(){const el=$("#tour"),cfg=GF.cfg;let i=0,cur=null,active=false;
const steps=()=>[
{t:`${GF.greet()}${cfg.name?", "+GF.esc(cfg.name):""}! 👋`,b:"Welcome to the Green Fire Code Editor. I will show you around in about one minute. First, what should I call you?",name:true},
{t:"1. Your files",b:"Your files live here. Tap ＋ to create a file, ⬆ to upload, and 📂 to open a folder from your laptop. Make folders by typing a path like css/style.css. Everything is arranged like a real project.",target:"#side",on:()=>{document.body.classList.add("menu");document.body.classList.remove("noside");GF.setView("files")},off:()=>document.body.classList.remove("menu")},
{t:"2. Write your code",b:"This is the editor. It colours your code and shows suggestions as you type: tap one to complete it. In an HTML file, type ! and press Tab to get a full page.",target:"#ed"},
{t:"3. Preview your work",b:"Press the Preview button to see your page. It slides in beside your code (full screen on phones) and refreshes as you type. Close it any time. Try pressing it now.",target:"#prevBtn",hook:true},
{t:"4. Console and Problems",b:"If something is wrong, this panel tells you in plain English, with the file and line. The Problems tab checks your HTML, CSS and JavaScript as you type. You can also type JavaScript in the console and run it.",target:"#panel",on:()=>GF.panel.show("con",true)},
{t:"5. Auto Save",b:"Your work saves by itself, so you can close this page and come back later. Open a folder on a laptop and it saves into real files too. Click here to turn Auto Save on or off. Ctrl+S saves instantly.",target:"#asave"},
{t:"6. Commands and shortcuts",b:"Press Ctrl+P to jump to any file, or Ctrl+Shift+P for every command. Tap ⚙ to change your theme colour and turn Auto Save, Auto Complete and Error Checking on or off.",target:"#setTop"},
{t:`You are ready${cfg.name?", "+GF.esc(cfg.name):""}! 🔥`,b:"Try this: open index.html, change the heading text, and watch the preview update. Learn. Build. Create. Grow.",last:true}];
function clear(){document.querySelectorAll(".tour-hl").forEach(x=>x.classList.remove("tour-hl"));if(cur&&cur.off)cur.off();cur=null}
function render(){clear();const S=steps(),st=S[i];cur=st;
  el.innerHTML=`<div class="dots">${S.map((x,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</div><h3>${st.t}</h3><p>${st.b}</p>${st.name?`<input id="tn" placeholder="Your first name" maxlength="30" value="${GF.esc(cfg.name)}" aria-label="Your name">`:""}
  <div class="acts">${i?'<button class="btn" id="tb">Back</button>':""}<button class="btn" id="ts">${st.last?"Close":"Skip"}</button><span class="sp"></span><button class="btn run" id="tnx">${st.last?"Start coding":"Next"}</button></div>`;
  el.classList.add("on");if(st.on)st.on();const t=st.target&&$(st.target);if(t)t.classList.add("tour-hl");
  const n=$("#tn");if(n){n.focus();n.onkeydown=e=>{if(e.key==="Enter")go(1)}}
  $("#tnx").onclick=()=>{if(st.last){finish(true)}else go(1)};$("#ts").onclick=()=>finish(false);const b=$("#tb");if(b)b.onclick=()=>go(-1)}
function go(d){const n=$("#tn");if(n){cfg.name=n.value.trim();GF.saveCfg();GF.refreshGreeting&&GF.refreshGreeting()}i=Math.max(0,Math.min(steps().length-1,i+d));render()}
function finish(go){clear();el.classList.remove("on");active=false;cfg.toured=true;GF.saveCfg();
  if(go){if("index.html"in GF.S.files)GF.openF("index.html");GF.preview.open()}}
$("#prevBtn").addEventListener("click",()=>{if(active&&cur&&cur.hook)setTimeout(()=>go(1),900)});
GF.tour={start(){i=0;active=true;render()}};
})();
