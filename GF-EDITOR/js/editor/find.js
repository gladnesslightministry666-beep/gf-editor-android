/* Find and replace inside the open file (Ctrl+F / Ctrl+H) */
(function(){const ta=GF.ta,mk=$("#mk"),box=$("#find"),fq=$("#fq"),fr=$("#fr");let idx=-1,M=[];
const matches=()=>{const q=fq.value.toLowerCase();if(!q)return[];const v=ta.value.toLowerCase(),r=[];let i=0;while((i=v.indexOf(q,i))>=0){r.push(i);i+=q.length}return r};
GF.paintMarks=()=>{if(!box.classList.contains("on")||!fq.value){mk.innerHTML="";return}
  M=matches();const v=ta.value,L=fq.value.length;let o="",p=0;M.forEach((m,i)=>{o+=GF.esc(v.slice(p,m))+`<mark${i===idx?' class="cur"':""}>`+GF.esc(v.slice(m,m+L))+"</mark>";p=m+L});
  mk.innerHTML=o+GF.esc(v.slice(p))+"\n";$("#fc").textContent=M.length?(idx>=0?idx+1:"–")+" of "+M.length:(fq.value?"No results":"");mk.scrollTop=ta.scrollTop};
function step(d){M=matches();if(!M.length){GF.paintMarks();return}
  if(idx<0){const c=ta.selectionStart;idx=d>0?M.findIndex(m=>m>=c):M.map(m=>m<c).lastIndexOf(true);if(idx<0)idx=d>0?0:M.length-1}else idx=(idx+d+M.length)%M.length;
  ta.setSelectionRange(M[idx],M[idx]+fq.value.length);GF.revealOffset(M[idx]);GF.paintMarks()}
GF.findOpen=rep=>{if(!GF.S.cur||GF.isImg(GF.S.cur))return;box.classList.add("on");const s=ta.value.slice(ta.selectionStart,ta.selectionEnd);
  if(s&&!s.includes("\n"))fq.value=s;idx=-1;GF.paintMarks();(rep?fr:fq).focus();(rep?fr:fq).select()};
GF.findClose=()=>{box.classList.remove("on");mk.innerHTML="";ta.focus()};
fq.addEventListener("input",()=>{idx=-1;GF.paintMarks();if(matches().length)step(1)});
fq.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();step(e.shiftKey?-1:1)}});
box.addEventListener("keydown",e=>{if(e.key==="Escape")GF.findClose()});
$("#fn").onclick=()=>step(1);$("#fp").onclick=()=>step(-1);$("#fx").onclick=GF.findClose;
$("#f1").onclick=()=>{M=matches();if(!M.length)return;if(idx<0)step(1);ta.focus();ta.setSelectionRange(M[idx],M[idx]+fq.value.length);GF.ins(fr.value);idx=-1;GF.paintMarks();step(1)};
$("#fa").onclick=()=>{const q=fq.value;if(!q)return;const n=matches().length;if(!n)return;const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi");
  ta.focus();ta.select();GF.ins(ta.value.replace(re,()=>fr.value));idx=-1;GF.paintMarks();GF.toast("Replaced "+n+" match"+(n>1?"es":""))};
ta.addEventListener("input",()=>{if(box.classList.contains("on")){idx=-1;GF.paintMarks()}});
})();
