/* Search and replace across every file (Ctrl+Shift+F) */
(function(){const S=GF.S,sq=$("#sq"),out=$("#sres");
function run(){const q=sq.value;if(!q){out.innerHTML="";return}const ql=q.toLowerCase();let h="";
  Object.keys(S.files).sort().forEach(p=>{if(GF.isImg(p))return;const hits=[];S.files[p].split("\n").forEach((l,i)=>{const c=l.toLowerCase().indexOf(ql);if(c>=0&&hits.length<50)hits.push([i+1,c,l.trim()])});
    if(hits.length)h+=`<div class="f">${GF.esc(p)} (${hits.length})</div>`+hits.map(x=>`<div class="m" data-f="${GF.enc(p)}" data-l="${x[0]}" data-c="${x[1]}">${GF.esc(x[2].slice(0,120))}</div>`).join("")});
  out.innerHTML=h||'<div class="empty">No results.</div>'}
sq.addEventListener("input",GF.debounce(run,200));
out.addEventListener("click",e=>{const m=e.target.closest(".m");if(!m)return;GF.openF(GF.dec(m.dataset.f));setTimeout(()=>GF.goTo(+m.dataset.l,+m.dataset.c+1,sq.value.length),30)});
$("#sra").onclick=()=>{const q=sq.value,r=$("#sr").value;if(!q)return;const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi");let n=0;
  if(!confirm('Replace every "'+q+'" with "'+r+'" in all files?'))return;
  Object.keys(S.files).forEach(p=>{if(GF.isImg(p))return;const t=S.files[p],o=t.replace(re,()=>{n++;return r});if(o!==t){S.files[p]=o;S.dirty.add(p)}});
  if(S.cur&&!GF.isImg(S.cur)){GF.ta.value=S.files[S.cur];GF.paint()}GF.persist();GF.tabs();GF.lint.all();run();GF.toast("Replaced "+n+" match"+(n===1?"":"es"))};
GF.showSearch=()=>{GF.setView("search");sq.focus();sq.select()};
})();
