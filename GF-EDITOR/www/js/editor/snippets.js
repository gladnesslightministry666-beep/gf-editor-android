/* Tab-expansion: Emmet-style HTML shortcuts (ul>li*3, div.card#main) and code snippets */
const VOIDT=/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
GF.VOID=VOIDT;
const TAGS=new Set("div p span a ul ol li h1 h2 h3 h4 h5 h6 button img input form section header footer nav main table tr td th label select option textarea article aside video audio script link meta style title body head html strong em small i b br hr pre code canvas iframe".split(" "));
const DEF={a:' href=""',img:' src="" alt=""',input:' type="text"',link:' rel="stylesheet" href=""',script:' src=""',meta:' name="" content=""',form:' action=""',label:' for=""'};
GF.DEF=DEF;
const BOILER=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Document</title>
</head>
<body>
  $0
</body>
</html>`;
const SNIP={
js:{log:"console.log($0);",fn:"function $0() {\n  \n}",for:"for (let i = 0; i < $0; i++) {\n  \n}",if:"if ($0) {\n  \n}",qs:'document.querySelector("$0")',id:'document.getElementById("$0")',ael:'$0.addEventListener("click", () => {\n  \n});',timeout:"setTimeout(() => {\n  $0\n}, 1000);",arrow:"const $0 = () => {\n  \n};"},
css:{center:"display: flex;\n  align-items: center;\n  justify-content: center;",bp:"@media (max-width: 768px) {\n  $0\n}",grid:"display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;"},
py:{def:"def $0():\n  pass",for:"for i in range($0):\n  pass",if:"if $0:\n  pass",print:"print($0)"}};
function el(s,ind,kids){const m=s.match(/^([a-z][a-z0-9-]*)?((?:[#.][\w-]+)*)(?:\{([^}]*)\})?(?:\*(\d+))?$/i);if(!m||(!m[1]&&!m[2]))throw 0;
  const t=m[1]||"div",id=(m[2].match(/#([\w-]+)/)||[])[1],cl=[...m[2].matchAll(/\.([\w-]+)/g)].map(x=>x[1]),n=+m[4]||1;
  let at=id?` id="${id}"`:"";if(cl.length)at+=` class="${cl.join(" ")}"`;at+=(DEF[t]||"").replace(/^ (\w+)/,(x,k)=>at.includes(k+"=")?"":x);
  if(VOIDT.test(t))return Array(n).fill(`${ind}<${t}${at}>`).join("\n");
  return Array.from({length:n},(_,k)=>kids?`${ind}<${t}${at}>\n${kids}\n${ind}</${t}>`:`${ind}<${t}${at}>${m[3]||(k?"":"$0")}</${t}>`).join("\n")}
function ex(a,ind){const pi=a.indexOf("+"),gi=a.indexOf(">");
  if(pi>=0&&(gi<0||pi<gi))return el(a.slice(0,pi),ind)+"\n"+ex(a.slice(pi+1),ind);
  if(gi>=0)return el(a.slice(0,gi),ind,ex(a.slice(gi+1),ind+"  "));
  return el(a,ind)}
GF.expand=()=>{const ta=GF.ta,v=ta.value,a=ta.selectionStart,ls=v.lastIndexOf("\n",a-1)+1,pre=v.slice(ls,a),k=GF.KIND[GF.ext(GF.S.cur)],ext=GF.ext(GF.S.cur);
  const m=pre.match(/(?:^|[\s>])([a-zA-Z!.#][\w.#>+*{}\-:!]*)$/);if(!m)return false;const tok=m[1];
  const run=txt=>{GF.sel(a-tok.length,a);GF.put(txt);return true};
  if(k==="html"){if(tok==="!"||tok==="html5")return run(BOILER);
    if(TAGS.has(tok)||/[.#>*+{]/.test(tok)){try{const out=ex(tok,"");return run(out.includes("$0")?out:out+"$0")}catch(e){}}}
  const sn=SNIP[ext==="py"?"py":k==="css"?"css":k==="js"?"js":""];if(sn&&sn[tok])return run(sn[tok]);return false};
