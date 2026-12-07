/* Auto-complete: a suggestion list that appears as you type. Tap or press Enter/Tab to accept. */
(function(){const ta=GF.ta,box=$("#ac"),ed=$("#ed"),C=GF.COMP,cv=document.createElement("canvas").getContext("2d");
let list=[],sel=0,from=0,word="",open=false,accepting=false;
const CH={tag:"‹›",attr:"=",prop:"P",val:"V",kw:"K",fn:"ƒ",snip:"S",var:"x"};
function rank(L,w){const q=w.toLowerCase(),seen=new Set(),r=[];
  L.forEach(it=>{const l=it.l.toLowerCase();if(seen.has(it.l))return;const s=!q||l.startsWith(q)?0:l.includes(q)?1:-1;if(s>=0){seen.add(it.l);r.push([s,it])}});
  r.sort((a,b)=>a[0]-b[0]||a[1].l.length-b[1].l.length);const out=r.map(x=>x[1]).slice(0,40);
  return out.length===1&&out[0].l===w?[]:out}
function words(){const m=new Set(ta.value.match(/[A-Za-z_$][\w$-]{2,}/g)||[]);return[...m].slice(0,80).map(w=>({l:w,t:w,k:"var"}))}
function modeOf(b){const ext=GF.ext(GF.S.cur),k=GF.KIND[ext];
  if(k==="css")return["css",b];if(ext==="py")return["py",b];if(["js","mjs","ts"].includes(ext))return["js",b];
  if(k==="html"&&ext!=="svg"&&ext!=="xml"){const lo=b.toLowerCase();
    for(const[tg,m]of[["script","js"],["style","css"]]){const o=lo.lastIndexOf("<"+tg),c=lo.lastIndexOf("</"+tg);if(o>c){const g=b.indexOf(">",o);if(g>=0)return[m,b.slice(g+1)]}}
    return["html",b]}
  return["none",b]}
function openTags(t){const st=[],re=/<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g;let m;t=t.replace(/<!--[\s\S]*?-->/g,"");
  while(m=re.exec(t)){const n=m[2].toLowerCase();if(GF.VOID.test(n)||m[3])continue;if(m[1]){const i=st.lastIndexOf(n);if(i>=0)st.length=i}else st.push(n)}return st}
function ctxHTML(b){const lt=b.lastIndexOf("<"),gt=b.lastIndexOf(">");if(lt<=gt)return null;const t=b.slice(lt);let m;
  if(m=t.match(/^<\/([\w-]*)$/)){const o=openTags(b.slice(0,lt)).pop();return o?{n:m[1].length,list:rank([{l:o,t:o+">",k:"tag",d:"close <"+o+">"}],m[1])}:null}
  if(m=t.match(/^<(!\w*)$/))return{n:m[1].length,list:rank([{l:"!DOCTYPE html",t:"!DOCTYPE html>",k:"kw",d:"document type"}],m[1])};
  if(m=t.match(/^<([\w-]*)$/))return{n:m[1].length,list:rank(C.tags,m[1])};
  if((t.match(/"/g)||[]).length%2)return null;
  if(m=t.match(/^<[\w-]+\s[^<>]*?([\w:-]*)$/))return{n:m[1].length,list:rank(C.attrs,m[1])};return null}
function ctxCSS(b){const t=b.replace(/\/\*[\s\S]*?(\*\/|$)/g," "),depth=(t.match(/{/g)||[]).length-(t.match(/}/g)||[]).length,
  cut=Math.max(t.lastIndexOf(";"),t.lastIndexOf("{"),t.lastIndexOf("}")),stmt=t.slice(cut+1);
  if(depth>0){if(stmt.includes(":")){const prop=stmt.split(":")[0].trim(),w=(stmt.match(/[-\w#]*$/)||[""])[0],cl=/color|background$|^border$|^outline$/.test(prop)?C.css.colors:null,
      L=(C.css.vals[prop]||cl||C.css.gen).split(" ").map(x=>({l:x,t:x,k:"val"}));return{n:w.length,list:rank(L,w)}}
    const w=(stmt.match(/[-\w]*$/)||[""])[0];return w?{n:w.length,list:rank(C.css.props,w)}:null}
  const w=(stmt.match(/[-\w@.#:]*$/)||[""])[0];if(!w)return null;
  if(w[0]==="@")return{n:w.length,list:rank(C.css.at,w)};if(w[0]===":")return{n:w.length,list:rank(C.css.pseudo,w)};
  if(/^[.#]/.test(w))return null;return{n:w.length,list:rank(C.tags.map(x=>({l:x.l,t:x.l,k:"tag"})),w)}}
function ctxJS(b){const line=b.slice(b.lastIndexOf("\n")+1),clean=line.replace(/\\./g,"");
  if(/\/\/.*$/.test(clean.replace(/(["'`]).*?\1/g,"")))return null;if((clean.match(/["'`]/g)||[]).length%2)return null;
  let m=line.match(/([\w$]+)\.([\w$]*)$/);if(m)return{n:m[2].length,list:rank(C.js.mem[m[1]]||C.js.gen,m[2])};
  const w=(line.match(/[\w$]*$/)||[""])[0];if(!w||/^\d/.test(w))return null;
  return{n:w.length,list:rank([...C.js.snip,...C.js.kw,...C.js.glb,...words()],w)}}
function ctxPY(b){const line=b.slice(b.lastIndexOf("\n")+1);if(/#/.test(line)||(line.replace(/\\./g,"").match(/["']/g)||[]).length%2)return null;
  const w=(line.match(/[\w]*$/)||[""])[0];return w?{n:w.length,list:rank([...C.py,...words()],w)}:null}
function close(){open=false;box.classList.remove("on")}
function render(){box.innerHTML=list.map((it,i)=>{const l=it.l,h=word&&l.toLowerCase().startsWith(word.toLowerCase())?`<mark>${GF.esc(l.slice(0,word.length))}</mark>${GF.esc(l.slice(word.length))}`:GF.esc(l);
  return`<div role="option" data-i="${i}" class="${i===sel?"on":""}"><b>${CH[it.k]||"•"}</b><span>${h}</span><small>${GF.esc(it.d||"")}</small></div>`}).join("");
  const o=$(".on",box);if(o)o.scrollIntoView({block:"nearest"})}
function place(){const cs=getComputedStyle(ta);cv.font=cs.fontSize+" "+cs.fontFamily;const cw=cv.measureText("0").width,lh=parseFloat(cs.lineHeight)||22,
  ls=ta.value.slice(0,ta.selectionStart).split("\n"),ln=ls.length-1;let col=0;for(const ch of ls[ln])col+=ch==="\t"?GF.cfg.tab-col%GF.cfg.tab:1;
  const gw=$("#gut").offsetWidth;let left=gw+12+(col-word.length)*cw-ta.scrollLeft,top=12+(ln+1)*lh-ta.scrollTop;
  if(top<0||top>ed.clientHeight){close();return}
  box.classList.add("on");const bw=box.offsetWidth,bh=box.offsetHeight;left=Math.max(4,Math.min(left,ed.clientWidth-bw-6));
  if(top+bh>ed.clientHeight-4)top=Math.max(4,top-lh-bh);box.style.left=left+"px";box.style.top=top+"px"}
function update(){const S=GF.S;if(!GF.cfg.autocomplete||!S.cur||ta.disabled||GF.isImg(S.cur)){close();return}
  const a=ta.selectionStart;if(a!==ta.selectionEnd){close();return}
  const[m,b]=modeOf(ta.value.slice(0,a));let r=null;
  try{r=m==="html"?ctxHTML(b):m==="css"?ctxCSS(b):m==="js"?ctxJS(b):m==="py"?ctxPY(b):null}catch(e){}
  if(!r||!r.list.length){close();return}
  list=r.list;from=a-r.n;word=ta.value.slice(from,a);sel=0;open=true;render();place()}
function accept(i){const it=list[i];if(!it)return;const a=ta.selectionStart;accepting=true;close();GF.sel(from,a);GF.put(it.t);accepting=false;
  if(it.k==="prop")setTimeout(update,0)}
GF.ac={close,key(e){if(!open)return false;const k=e.key;
  if(k==="ArrowDown"||k==="ArrowUp"){e.preventDefault();sel=(sel+(k==="ArrowDown"?1:-1)+list.length)%list.length;render();return true}
  if((k==="Enter"||k==="Tab")&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();accept(sel);return true}
  if(k==="Escape"){e.preventDefault();close();return true}
  if(k==="ArrowLeft"||k==="ArrowRight"||k==="Home"||k==="End")close();return false}};
ta.addEventListener("input",e=>{if(accepting)return;const t=e.inputType||"";
  if(t.startsWith("insert")&&!/Paste|Drop|LineBreak|Paragraph/.test(t)||t==="deleteContentBackward")update();else close()});
ta.addEventListener("blur",()=>setTimeout(close,120));ta.addEventListener("scroll",()=>open&&place());ta.addEventListener("mousedown",close);
box.addEventListener("mousedown",e=>e.preventDefault());
box.addEventListener("click",e=>{const d=e.target.closest("[data-i]");if(d)accept(+d.dataset.i)});
addEventListener("resize",close);
})();
