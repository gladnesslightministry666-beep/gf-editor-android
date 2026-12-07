/* The editor: text layers, typing helpers, keyboard shortcuts */
(function(){
const ta=$("#ta"),hl=$("#hl"),mk=$("#mk"),gut=$("#gut"),S=GF.S;GF.ta=ta;
const PAIRS={"(":")","[":"]","{":"}",'"':'"',"'":"'","`":"`"},QUOTES="\"'`";
const lineStart=(v,i)=>v.lastIndexOf("\n",i-1)+1;
const sync=()=>{hl.scrollTop=mk.scrollTop=ta.scrollTop;hl.scrollLeft=mk.scrollLeft=ta.scrollLeft;gut.scrollTop=ta.scrollTop};
GF.sync=sync;
GF.ins=t=>{ta.focus();if(!document.execCommand("insertText",false,t)){ta.setRangeText(t,ta.selectionStart,ta.selectionEnd,"end");ta.dispatchEvent(new Event("input"))}};
GF.sel=(a,b)=>ta.setSelectionRange(a,b===undefined?a:b);
GF.putRaw=t=>{const s=ta.selectionStart,i=t.indexOf("$0");GF.ins(t.replace("$0",""));if(i>=0)GF.sel(s+i)};
GF.put=t=>{const v=ta.value,a=ta.selectionStart,ind=v.slice(lineStart(v,a),a).match(/^\s*/)[0];GF.putRaw(t.replace(/\n/g,"\n"+ind))};
GF.paint=()=>{const p=GF.S.cur,img=GF.isImg(p);hl.innerHTML=GF.highlight(ta.value,p)+"\n";
  const n=ta.value.split("\n").length,pr=GF.lineProblems?GF.lineProblems(p):{};let g="";
  for(let i=1;i<=n;i++)g+=pr[i]?`<span class="g${pr[i]}">${i}</span>\n`:i+"\n";gut.innerHTML=g;
  if(GF.paintMarks)GF.paintMarks();sync()};
GF.pos=()=>{const v=ta.value.slice(0,ta.selectionStart).split("\n");$("#pos").textContent="Ln "+v.length+", Col "+(v[v.length-1].length+1)};
GF.revealOffset=off=>{const line=ta.value.slice(0,off).split("\n").length,lh=parseFloat(getComputedStyle(ta).lineHeight)||22;
  if((line-1)*lh<ta.scrollTop||line*lh>ta.scrollTop+ta.clientHeight-lh)ta.scrollTop=Math.max(0,(line-1)*lh-ta.clientHeight/3);sync()};
GF.goTo=(line,col=1,len=0)=>{const L=ta.value.split("\n");let off=0;for(let i=0;i<line-1&&i<L.length;i++)off+=L[i].length+1;off+=col-1;
  ta.focus();ta.setSelectionRange(off,off+len);GF.revealOffset(off);GF.pos()};
function block(){const v=ta.value,a=ta.selectionStart,b=ta.selectionEnd,s=lineStart(v,a);let e=v.indexOf("\n",b>a&&v[b-1]==="\n"?b-1:b);if(e<0)e=v.length;return{v,a,b,s,e}}
GF.moveLines=d=>{const{v,a,b,s,e}=block(),txt=v.slice(s,e);
  if(d<0){if(!s)return;const ps=lineStart(v,s-1),prev=v.slice(ps,s-1);GF.sel(ps,e);GF.ins(txt+"\n"+prev);GF.sel(ps+a-s,ps+b-s)}
  else{if(e>=v.length)return;let ne=v.indexOf("\n",e+1);if(ne<0)ne=v.length;const next=v.slice(e+1,ne);GF.sel(s,ne);GF.ins(next+"\n"+txt);const o=next.length+1;GF.sel(a+o,b+o)}};
GF.dupLines=()=>{const{v,s,e}=block();GF.sel(e,e);GF.ins("\n"+v.slice(s,e))};
GF.delLines=()=>{const{v,s,e}=block();GF.sel(e>=v.length&&s>0?s-1:s,Math.min(e+1,v.length));document.execCommand("delete")};
function reindent(dir){const{v,a,b,s,e}=block(),sp=" ".repeat(GF.cfg.tab),lines=v.slice(s,e).split("\n");
  const out=lines.map(l=>dir>0?sp+l:l.replace(new RegExp("^( {1,"+GF.cfg.tab+"}|\\t)"),""));GF.sel(s,e);GF.ins(out.join("\n"));GF.sel(s,s+out.join("\n").length)}
GF.toggleComment=()=>{const{v,s,e}=block(),k=GF.KIND[GF.ext(S.cur)],ext=GF.ext(S.cur),txt=v.slice(s,e);let out;
  if(k==="html"||k==="css"){const[o,c]=k==="html"?["<!-- "," -->"]:["/* "," */"],t=txt.trim();
    out=t.startsWith(o.trim())&&t.endsWith(c.trim())?txt.replace(o,"").replace(c,""):txt.match(/^\s*/)[0]+o+txt.trim()+c}
  else{const m=ext==="py"?"#":"//",L=txt.split("\n"),all=L.every(l=>!l.trim()||l.trim().startsWith(m));
    out=L.map(l=>!l.trim()?l:all?l.replace(m+" ","").replace(m,""):l.replace(/^(\s*)/,"$1"+m+" ")).join("\n")}
  GF.sel(s,e);GF.ins(out);GF.sel(s,s+out.length)};
GF.tabKey=()=>{const a=ta.selectionStart,b=ta.selectionEnd;if(a!==b&&ta.value.slice(a,b).includes("\n"))return reindent(1);if(a===b&&GF.expand())return;GF.ins(" ".repeat(GF.cfg.tab))};
function enter(){const v=ta.value,a=ta.selectionStart,ls=lineStart(v,a),ln=v.slice(ls,a),sp=" ".repeat(GF.cfg.tab),ext=GF.ext(S.cur),html=GF.KIND[ext]==="html";
  const ind=ln.match(/^\s*/)[0],p=v[a-1],n=v[a],tm=ln.match(/<([a-zA-Z][\w-]*)[^<>]*>\s*$/);
  const opens=/[{(\[]\s*$/.test(ln)||(ext==="py"&&/:\s*$/.test(ln))||(html&&tm&&!GF.VOID.test(tm[1])&&!/\/>\s*$/.test(ln));
  if(p&&n&&((p==="{"&&n==="}")||(p==="("&&n===")")||(p==="["&&n==="]")||(html&&p===">"&&n==="<"&&v[a+1]==="/")))GF.putRaw("\n"+ind+sp+"$0\n"+ind);
  else GF.ins("\n"+ind+(opens?sp:""))}
ta.addEventListener("beforeinput",e=>{if(!S.cur)return;const v=ta.value,a=ta.selectionStart,b=ta.selectionEnd,k=GF.KIND[GF.ext(S.cur)],t=e.inputType;
  if(t==="insertLineBreak"||t==="insertParagraph"){e.preventDefault();enter();return}
  if(!GF.cfg.autoclose)return;
  if(t==="insertText"&&e.data&&e.data.length===1){const d=e.data,prev=v[a-1]||"",next=v[a]||"";
    if(PAIRS[d]){
      if(a!==b){e.preventDefault();GF.ins(d+v.slice(a,b)+PAIRS[d]);GF.sel(a+1,b+1);return}
      if(QUOTES.includes(d)){if(next===d){e.preventDefault();GF.sel(a+1);return}if(/\w/.test(prev)||/\w/.test(next))return}
      else if(/\w/.test(next))return;
      e.preventDefault();GF.ins(d+PAIRS[d]);GF.sel(a+1);return}
    if(")]}".includes(d)&&next===d){e.preventDefault();GF.sel(a+1);return}
    if(d===">"&&k==="html"&&prev!=="/"){const m=v.slice(0,a).match(/<([a-zA-Z][\w-]*)(?:\s[^<>]*)?$/);if(m&&!GF.VOID.test(m[1])){e.preventDefault();GF.ins("></"+m[1]+">");GF.sel(a+1)}}}
  if(t==="deleteContentBackward"&&a===b){const p=v[a-1],n=v[a];if(p&&PAIRS[p]===n){e.preventDefault();GF.sel(a-1,a+1);document.execCommand("delete")}}});
ta.addEventListener("input",()=>{if(!S.cur||GF.isImg(S.cur))return;S.files[S.cur]=ta.value;S.dirty.add(S.cur);GF.paint();GF.pos();GF.afterEdit()});
ta.addEventListener("scroll",sync);["keyup","click","select"].forEach(v=>ta.addEventListener(v,GF.pos));
ta.addEventListener("keydown",e=>{if(GF.ac&&GF.ac.key(e))return;const c=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
  if(e.key==="Tab"){e.preventDefault();e.shiftKey?reindent(-1):GF.tabKey()}
  else if(c&&e.key==="/"){e.preventDefault();GF.toggleComment()}
  else if(e.altKey&&e.shiftKey&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();GF.dupLines()}
  else if(e.altKey&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();GF.moveLines(e.key==="ArrowUp"?-1:1)}
  else if(c&&e.shiftKey&&k==="k"){e.preventDefault();GF.delLines()}});
GF.formatDoc=()=>{const p=S.cur;if(!p)return;const out=GF.format(ta.value,p);if(out===null){GF.toast("Formatting works for HTML, CSS and JavaScript files");return}
  if(out===ta.value){GF.toast("Already formatted");return}const y=ta.scrollTop;ta.select();GF.ins(out);ta.scrollTop=y;GF.toast("Document formatted")};
})();
