/* Explorer, tabs, files and folders, open folder (with fallbacks), upload, drag and drop, saving */
(function(){const S=GF.S,enc=GF.enc,dec=GF.dec,BK="gfwa-backup-v1";
const parentOf=p=>p.includes("/")?p.slice(0,p.lastIndexOf("/")):"";
const cmp=(a,b)=>a.split("/").pop().localeCompare(b.split("/").pop(),undefined,{numeric:true});
const row=(p,d,t)=>{const nm=GF.esc(p.split("/").pop()),st=`style="padding-left:${10+d*14}px"`;
  if(t==="dir")return`<div class="row${S.sel===p?" sel":""}" ${st} data-d="${enc(p)}"><span class="ic dir">${S.folded.has(p)?"▸":"▾"}</span><span class="n">${nm}</span><button class="a" data-n="1" title="New file here" aria-label="New file here">＋</button><button class="a" data-m="1" title="New folder here" aria-label="New folder here">📁</button><button class="a" data-x="1" title="Delete folder" aria-label="Delete folder">🗑</button></div>`;
  if(t==="other")return`<div class="row dim" ${st} data-o="1"><span class="ic">≡</span><span class="n">${nm}</span></div>`;
  return`<div class="row${p===S.cur?" on":""}" ${st} data-p="${enc(p)}">${GF.badge(p)}<span class="n">${nm}</span><button class="a" data-r="1" title="Rename" aria-label="Rename">✎</button><button class="a" data-x="1" title="Delete" aria-label="Delete">🗑</button></div>`};
GF.tree=()=>{const dirs=new Set(S.dirs),all=[...Object.keys(S.files),...S.others];
  all.forEach(p=>{const a=p.split("/");for(let i=1;i<a.length;i++)dirs.add(a.slice(0,i).join("/"))});
  [...dirs].forEach(d=>{const a=d.split("/");for(let i=1;i<a.length;i++)dirs.add(a.slice(0,i).join("/"))});
  const kids={"":{d:[],f:[],o:[]}};dirs.forEach(d=>kids[d]={d:[],f:[],o:[]});
  dirs.forEach(d=>kids[parentOf(d)].d.push(d));Object.keys(S.files).forEach(p=>kids[parentOf(p)].f.push(p));S.others.forEach(p=>kids[parentOf(p)].o.push(p));
  let h="";(function walk(par,dp){const k=kids[par];k.d.sort(cmp).forEach(d=>{h+=row(d,dp,"dir");if(!S.folded.has(d))walk(d,dp+1)});k.f.sort(cmp).forEach(p=>h+=row(p,dp,"file"));k.o.sort(cmp).forEach(p=>h+=row(p,dp,"other"))})("",0);
  $("#tree").innerHTML=h||`<p class="empty">${S.root?"The folder “"+GF.esc(S.root)+"” is empty.":"No files yet."}<br>Tap <b>＋ File</b> to create your first file.</p>`};
GF.tabs=()=>{$("#tabs").innerHTML=S.open.map(p=>`<div class="tab${p===S.cur?" on":""}" role="tab" tabindex="0" data-p="${enc(p)}">${GF.badge(p)}${GF.esc(p.split("/").pop())}<span class="x" data-c="1" aria-label="Close">${S.dirty.has(p)?"●":"×"}</span></div>`).join("")};
GF.labels=()=>{$("#pname").textContent=S.root||"Green Fire Project";$("#cf").hidden=!S.root;
  $("#loc").textContent=S.dirH?"📁 "+S.root+" · saving to your device":S.root?"📁 "+S.root+" · copy in browser":"Browser workspace"};
GF.show=()=>{const c=S.cur,ta=GF.ta,img=c&&GF.isImg(c);GF.labels();GF.tree();GF.tabs();
  $("#welcome").style.display=c?"none":"flex";$("#imgview").style.display=img?"flex":"none";if(img)$("#imgview img").src=S.files[c];
  ta.disabled=!c||img;ta.value=c&&!img?S.files[c]:"";
  $("#lang").textContent=c?(GF.NAME[GF.ext(c)]||"Plain Text"):"";$("#crumbs").textContent=c?c.split("/").join("  ›  "):"";
  GF.paint();GF.pos();GF.persist(false,!!S.root);if(GF.rain)GF.rain();if(c)GF.lint.run(c)};
GF.openF=p=>{if(!(p in S.files))return;if(!S.open.includes(p))S.open.push(p);S.cur=p;S.sel=parentOf(p);GF.show();document.body.classList.remove("menu");if(S.previewOpen&&!GF.isImg(p))GF.run()};
GF.closeF=p=>{S.open=S.open.filter(x=>x!==p);if(S.cur===p)S.cur=S.open[S.open.length-1]||null;GF.show()};
/* real folder (File System Access API) */
async function par(p,mk){let d=S.dirH;const a=p.split("/"),n=a.pop();for(const s of a)d=await d.getDirectoryHandle(s,{create:mk});return[d,n]}
async function dwrite(p,t){const[d,n]=await par(p,true),h=await d.getFileHandle(n,{create:true}),w=await h.createWritable();
  await w.write(GF.isImg(p)&&/^data:/.test(t)?await(await fetch(t)).blob():t);await w.close()}
async function ddel(p,rec){const[d,n]=await par(p,false);await d.removeEntry(n,{recursive:!!rec})}
async function mkdirs(p){let d=S.dirH;for(const s of p.split("/").filter(Boolean))d=await d.getDirectoryHandle(s,{create:true})}
GF.writeDisk=async p=>{if(!S.dirH||!(p in S.files))return;try{await dwrite(p,S.files[p]);S.dirty.delete(p);GF.tabs();GF.setSaved()}catch(e){GF.toast("Could not write "+p+" to your folder")}};
GF.saveAll=async quiet=>{const list=[...S.dirty];GF.persist(true,!!S.root);
  if(S.dirH)for(const p of list){try{await dwrite(p,S.files[p])}catch(e){GF.toast("Could not write "+p+" to your folder");return}}
  S.dirty.clear();GF.tabs();GF.setSaved();if(!quiet)GF.toast(S.dirH?"Saved to your folder":S.root?"Saved in your browser. Use 📦 ZIP to keep a copy on your device.":"Saved in your browser")};
const addParents=p=>{const a=p.split("/");for(let i=1;i<a.length;i++)S.dirs.add(a.slice(0,i).join("/"))};
GF.newFile=async pre=>{let n=prompt("Name your new file (example: notes.txt or css/style.css)",pre!==undefined?pre:(S.sel?S.sel+"/":""));if(!n)return;n=GF.norm(n.trim());if(!n||n.endsWith("/"))return;
  if(n in S.files){GF.openF(n);return}S.files[n]="";addParents(n);
  if(S.dirH)try{await dwrite(n,"")}catch(e){GF.toast("Could not create the file on your device")}GF.openF(n);GF.ta.focus()};
GF.newFolder=async pre=>{let n=prompt("Name your new folder (example: images or css/themes)",pre!==undefined?pre:(S.sel?S.sel+"/":""));if(!n)return;n=GF.norm(n.trim());if(!n)return;
  S.dirs.add(n);addParents(n);S.folded.delete(n);S.sel=n;if(S.dirH)try{await mkdirs(n)}catch(e){GF.toast("Could not create the folder on your device")}GF.show();GF.toast("Folder “"+n+"” created. Tap ＋ beside it to add files.")};
GF.delFile=async p=>{if(!confirm("Delete "+p+"?"))return;delete S.files[p];S.dirty.delete(p);S.open=S.open.filter(x=>x!==p);if(S.cur===p)S.cur=S.open[0]||null;
  if(S.dirH)try{await ddel(p)}catch(e){}GF.show();GF.lint.all()};
async function delFolder(f){const L=Object.keys(S.files).filter(p=>p.startsWith(f+"/"));if(!confirm("Delete the folder “"+f+"” and everything inside it?"))return;
  L.forEach(p=>{delete S.files[p];S.dirty.delete(p);S.open=S.open.filter(x=>x!==p)});[...S.others].forEach(p=>p.startsWith(f+"/")&&S.others.delete(p));
  [...S.dirs].forEach(d=>(d===f||d.startsWith(f+"/"))&&S.dirs.delete(d));S.sel="";
  if(S.dirH)try{await ddel(f,true)}catch(e){}if(!(S.cur in S.files))S.cur=S.open[0]||null;GF.show();GF.lint.all()}
async function renFile(p){let n=prompt("New name",p);if(!n||(n=GF.norm(n.trim()))===p||!n)return;if(n in S.files){GF.toast("That name already exists");return}
  S.files[n]=S.files[p];delete S.files[p];addParents(n);S.open=S.open.map(x=>x===p?n:x);if(S.cur===p)S.cur=n;if(S.dirty.delete(p))S.dirty.add(n);
  if(S.dirH)try{await dwrite(n,S.files[n]);await ddel(p)}catch(e){}GF.show();GF.lint.all()}
GF.dlFile=()=>{const p=S.cur;if(!p)return;const a=document.createElement("a"),v=S.files[p];
  a.href=/^data:/.test(v)&&GF.isImg(p)?v:URL.createObjectURL(new Blob([v]));a.download=p.split("/").pop();a.click()};
const readURL=f=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(f)});
/* open folder */
const backup=()=>{if(S.root)return;try{localStorage.setItem(BK,JSON.stringify({files:S.files,open:S.open,cur:S.cur,dirs:[...S.dirs]}))}catch(e){}};
function reset(){S.files={};S.open=[];S.cur=null;S.dirty.clear();S.dirs=new Set();S.others=new Set();S.sel="";S.folded.clear()}
function adopt(msg){S.cur=S.files["index.html"]!==undefined?"index.html":Object.keys(S.files).find(p=>!GF.isImg(p))||null;S.open=S.cur?[S.cur]:[];
  document.body.classList.remove("noside");GF.show();GF.lint.all();if(S.previewOpen)GF.run();GF.toast(msg)}
let count=0;
async function walk(d,pre,depth){for await(const[nm,h]of d.entries()){if(nm[0]==="."||nm==="node_modules"||++count>800)continue;
  if(h.kind==="directory"){S.dirs.add(pre+nm);if(depth<6)await walk(h,pre+nm+"/",depth+1)}
  else if(GF.TXT.test(nm)){const f=await h.getFile();if(f.size<1e6)S.files[pre+nm]=await f.text();else S.others.add(pre+nm)}
  else if(GF.IMG.test(nm)){const f=await h.getFile();if(f.size<4e5)S.files[pre+nm]=await readURL(f);else S.others.add(pre+nm)}
  else S.others.add(pre+nm)}}
GF.openFolder=async()=>{
  if(!window.showDirectoryPicker){$("#fdir").click();return}
  let d;try{d=await showDirectoryPicker({mode:"readwrite"})}catch(e){if(e&&e.name==="AbortError")return;GF.toast("This browser would not give direct access to that folder ("+((e&&e.name)||"error")+"). Choose it again to open a copy.");$("#fdir").click();return}
  backup();reset();S.dirH=d;S.root=d.name;count=0;GF.toast("Opening folder…");
  try{await walk(d,"",0)}catch(e){GF.toast("Some items in the folder could not be read")}
  adopt(Object.keys(S.files).length||S.dirs.size||S.others.size?"Folder opened. Whatever you save goes into this folder on your device.":"Folder opened. It is empty, so tap ＋ File to create your first file.")};
GF.importFolder=async fs=>{fs=[...fs];if(!fs.length)return;backup();const root=(fs[0].webkitRelativePath||"folder/").split("/")[0];reset();S.dirH=null;S.root=root;let n=0;GF.toast("Opening folder…");
  for(const f of fs){const rel=(f.webkitRelativePath||f.name).split("/").slice(1).join("/");if(!rel||/(^|\/)(\.[^/]*|node_modules)(\/|$)/.test(rel)||++n>800)continue;
    const a=rel.split("/");for(let i=1;i<a.length;i++)S.dirs.add(a.slice(0,i).join("/"));
    if(GF.TXT.test(rel)&&f.size<1e6)S.files[rel]=await f.text();else if(GF.IMG.test(rel)&&f.size<4e5)S.files[rel]=await readURL(f);else S.others.add(rel)}
  adopt("Opened a copy of “"+root+"”. This browser cannot save back into the folder, so use 📦 ZIP to keep your changes.")};
GF.closeFolder=()=>{if(!S.root){GF.toast("No folder is open");return}const b=jget(BK);S.dirH=null;S.root="";S.others=new Set();S.dirty.clear();S.sel="";
  if(b&&b.files&&Object.keys(b.files).length){S.files=b.files;S.open=(b.open||[]).filter(p=>p in b.files);S.cur=b.cur in b.files?b.cur:S.open[0]||null;S.dirs=new Set(b.dirs||[])}
  else{S.files={...GF.START};S.open=["index.html"];S.cur="index.html";S.dirs=new Set(["css","js"])}
  GF.show();GF.lint.all();if(S.previewOpen)GF.run();GF.toast("Folder closed. Back to your browser workspace.")};
GF.upload=async fs=>{let c=0;for(const f of fs){let n=(S.sel?S.sel+"/":"")+f.name;while(n in S.files)n=parentOf(n)+(parentOf(n)?"/":"")+"copy-"+n.split("/").pop();
  if(GF.TXT.test(f.name)&&f.size<1e6){S.files[n]=await f.text();c++;if(!S.cur)S.cur=n;if(S.dirH)GF.writeDisk(n)}
  else if(GF.IMG.test(f.name)&&f.size<4e5){S.files[n]=await readURL(f);c++;if(S.dirH)GF.writeDisk(n)}
  else GF.toast(f.name+": only code files and images under 400 KB can be added")}
  if(c){if(S.cur&&!S.open.includes(S.cur))S.open.push(S.cur);GF.show();GF.lint.all();GF.toast("Added "+c+" file"+(c>1?"s":""))}};
$("#tree").addEventListener("click",e=>{const r=e.target.closest(".row");
  if(!r){S.sel="";GF.tree();return}
  if(r.dataset.o){GF.toast("This file type cannot be opened here, but it stays safe in your folder.");return}
  if(r.dataset.d){const f=dec(r.dataset.d);S.sel=f;if(e.target.dataset.n)return GF.newFile(f+"/");if(e.target.dataset.m)return GF.newFolder(f+"/");if(e.target.dataset.x)return delFolder(f);S.folded.has(f)?S.folded.delete(f):S.folded.add(f);return GF.tree()}
  const p=dec(r.dataset.p);S.sel=parentOf(p);if(e.target.dataset.x)GF.delFile(p);else if(e.target.dataset.r)renFile(p);else GF.openF(p)});
$("#tabs").addEventListener("click",e=>{const t=e.target.closest(".tab");if(!t)return;const p=dec(t.dataset.p);if(e.target.dataset.c)GF.closeF(p);else{S.cur=p;S.sel=parentOf(p);GF.show();if(S.previewOpen&&!GF.isImg(p))GF.run()}});
$("#tabs").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const t=e.target.closest(".tab");if(t){e.preventDefault();GF.openF(dec(t.dataset.p))}}});
$("#nf").onclick=$("#w1").onclick=()=>GF.newFile();$("#nd").onclick=()=>GF.newFolder();$("#of").onclick=$("#w2").onclick=GF.openFolder;$("#cf").onclick=GF.closeFolder;
$("#up").onclick=$("#w3").onclick=()=>$("#fin").click();$("#fin").onchange=e=>{GF.upload(e.target.files);e.target.value=""};
$("#fdir").onchange=e=>{GF.importFolder(e.target.files);e.target.value=""};
$("#save").onclick=()=>GF.saveAll();
$("#app").addEventListener("dragover",e=>e.preventDefault());$("#app").addEventListener("drop",e=>{e.preventDefault();if(e.dataTransfer.files.length)GF.upload(e.dataTransfer.files)});
})();
