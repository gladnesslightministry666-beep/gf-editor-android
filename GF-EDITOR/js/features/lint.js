/* Checks your code and explains mistakes in plain English */
(function(){
GF.problems={};
const blank=s=>s.replace(/[^\n]/g," "),E=(line,msg)=>({line,sev:"error",msg}),W=(line,msg)=>({line,sev:"warn",msg});
function html(t){const out=[],lnOf=(s,i)=>s.slice(0,i).split("\n").length;
  const src=t.replace(/<!--[\s\S]*?-->/g,blank).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,m=>{const i=m.indexOf(">")+1,j=m.lastIndexOf("</");return m.slice(0,i)+blank(m.slice(i,j))+m.slice(j)});
  const st=[],re=/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g;let m;
  while(m=re.exec(src)){const cl=m[1],tag=m[2],at=m[3],self=m[4],l=lnOf(src,m.index),T=tag.toLowerCase();
    if((at.match(/"/g)||[]).length%2)out.push(E(l,`A quote (") is missing in <${tag}>. Every opening quote needs a closing quote.`));
    if(!cl){if(T==="img"&&!/\balt\s*=/.test(at))out.push(W(l,"This <img> has no alt text. Add alt=\"description\" so everyone can understand the picture."));
      if(!GF.VOID.test(T)&&!self)st.push({T,l})}
    else if(!GF.VOID.test(T)){const top=st[st.length-1];
      if(!top)out.push(E(l,`</${tag}> has no matching <${tag}>. Remove it, or add the opening tag.`));
      else if(top.T===T)st.pop();
      else{const k=st.map(x=>x.T).lastIndexOf(T);
        if(k<0)out.push(E(l,`</${tag}> has no matching <${tag}>. Remove it, or add the opening tag.`));
        else{out.push(E(top.l,`<${top.T}> on line ${top.l} is not closed before </${tag}> on line ${l}. Tags must close in the order they opened.`));st.length=k}}}}
  st.forEach(x=>out.push(E(x.l,`<${x.T}> is never closed. Add </${x.T}> where it should end.`)));
  if(/<html/i.test(src)&&!/<!doctype/i.test(src))out.push(W(1,"Add <!DOCTYPE html> at the very top so browsers read your page correctly."));
  if(/<head/i.test(src)&&!/<title/i.test(src))out.push(W(1,"Add a <title> inside <head>. It shows on the browser tab."));
  return out}
function css(t){const out=[],L=t.replace(/\/\*[\s\S]*?\*\//g,blank).split("\n"),stack=[];let prev=";";
  L.forEach((raw,i)=>{const ln=i+1,s=raw.trim();if(!s)return;const top=stack[stack.length-1],both=s.includes("{")&&s.includes("}");
    if(!both&&top&&!top.h.startsWith("@")&&!s.includes("{")&&!s.startsWith("}")){
      const next=(L.slice(i+1).find(x=>x.trim())||"").trim(),parts=s.split(";").map(x=>x.trim()).filter(Boolean);
      if(!s.includes(":")&&/[;{]$/.test(prev))out.push(E(ln,"This line is missing a colon (:). CSS declarations look like property: value;"));
      parts.forEach((pt,k)=>{const dm=pt.match(/^([-\w]+)\s*:\s*(.*)$/);if(!dm)return;const p=dm[1],val=dm[2].replace(/\s*!important/,"");
        if(!p.startsWith("--")&&window.CSS&&CSS.supports){
          if(!CSS.supports(p,"inherit"))out.push(W(ln,`"${p}" is not a CSS property. Check the spelling (for example: color, not colour).`));
          else if(val&&!/var\(|,\s*$/.test(val)&&!CSS.supports(p,val))out.push(W(ln,`"${val}" is not a valid value for ${p}.`))}
        if(k===parts.length-1&&!/[;,]$/.test(s)&&/^[-\w]+\s*:/.test(next))out.push(E(ln,"Missing a semicolon (;) at the end of this line."))})}
    if(!both){if(s.includes("{"))stack.push({h:s.replace(/\{.*/,"").trim(),l:ln});else if(s.startsWith("}")){if(stack.length)stack.pop();else out.push(E(ln,"Extra } found. There is no matching { for it."))}}
    prev=s});
  stack.forEach(x=>out.push(E(x.l,"The { on this line is never closed. Add a } where the block ends.")));
  return out}
function brackets(t){const out=[],st=[],pairs={")":"(","]":"[","}":"{"};let line=1,i=0,q=null;
  for(;i<t.length;i++){const c=t[i],n=t[i+1];
    if(c==="\n"){line++;if(q==="//")q=null;continue}
    if(q==="//")continue;if(q==="/*"){if(c==="*"&&n==="/"){q=null;i++}continue}
    if(q){if(c==="\\"){i++;continue}if(c===q)q=null;continue}
    if(c==="/"&&n==="/"){q="//";continue}if(c==="/"&&n==="*"){q="/*";i++;continue}
    if(c==='"'||c==="'"||c==="`"){q=c;continue}
    if("([{".includes(c))st.push({c,line});
    else if(pairs[c]){const o=st.pop();if(!o){out.push(E(line,`Extra ${c} found. There is no matching ${pairs[c]} for it.`));}else if(o.c!==pairs[c]){out.push(E(line,`${c} does not match the ${o.c} opened on line ${o.line}.`));break}}}
  if(q&&q!=="//"&&q!=="/*"&&!out.length)out.push(E(line,"A string is not closed. Add the missing "+(q==="`"?"backtick":"quote ("+q+")")+"."));
  if(!out.length)st.forEach(o=>out.push(E(o.line,`${o.c} opened here is never closed. Add ${{"(":")","[":"]","{":"}"}[o.c]}.`)));return out}
const SYN=[[/Unexpected token '?([^']*)'?/,m=>`Unexpected "${m[1]}". Check the characters just before it: a missing comma, bracket or quote is the usual cause.`],[/Unexpected identifier/,()=>"Unexpected word. You may be missing a comma, operator or semicolon just before it."],[/Invalid or unexpected token/,()=>"A character here is not valid JavaScript. This is often a missing quote."],[/Unexpected end of input/,()=>"The code ends too early. Something like } or ) is missing."],[/missing \) after argument list/,()=>"A ) is missing. Check the function call on this line."],[/Unexpected string/,()=>"Unexpected text in quotes. A comma or + may be missing before it."],[/Unexpected number/,()=>"Unexpected number. A comma or operator may be missing before it."]];
function js(t){if(/^\s*(import|export)\b/m.test(t)||t.length>2e5)return[];const out=brackets(t);if(out.length)return out;
  const AF=Object.getPrototypeOf(async function(){}).constructor;
  try{new AF(t)}catch(e){const lines=t.split("\n");let ln=lines.length;
    for(let i=1;i<=lines.length;i++){try{new AF(lines.slice(0,i).join("\n"))}catch(x){if(!/end of input|Unterminated template|missing \)/i.test(x.message)){ln=i;break}}}
    let msg=e.message;for(const[r,f]of SYN){const m=msg.match(r);if(m){msg=f(m);break}}
    out.push(E(ln,msg));return out}
  t.split("\n").forEach((l,i)=>{if(/\bif\s*\([^=!<>]*[^=!<>]=[^=][^)]*\)/.test(l.replace(/(["'`]).*?\1/g,"")))out.push(W(i+1,"Single = assigns a value. To compare, use == or === inside if ( )."))});
  return out}
function json(t){try{JSON.parse(t)}catch(e){let ln=1;const m=e.message.match(/position (\d+)/)||[],lm=e.message.match(/line (\d+)/);
  if(lm)ln=+lm[1];else if(m[1])ln=t.slice(0,+m[1]).split("\n").length;return[E(ln,"This JSON is not valid: "+e.message.replace(/ in JSON.*/,"")+". Check commas and double quotes.")]}return[]}
GF.lintText=(p,t)=>{if(!GF.cfg.errorcheck)return[];try{const e=GF.ext(p);if(e==="json")return json(t);const k=GF.KIND[e];if(e==="svg"||e==="xml"||GF.isImg(p))return[];return k==="html"?html(t):k==="css"?css(t):(e==="js"||e==="mjs")?js(t):[]}catch(x){return[]}};
GF.lint={run(p){if(!p||!(p in GF.S.files))return;GF.problems[p]=GF.lintText(p,GF.S.files[p]);GF.paint();GF.panelUpdate&&GF.panelUpdate()},
  all(){Object.keys(GF.problems).forEach(k=>{if(!(k in GF.S.files))delete GF.problems[k]});Object.keys(GF.S.files).forEach(p=>GF.problems[p]=GF.lintText(p,GF.S.files[p]));GF.panelUpdate&&GF.panelUpdate()}};
GF.lineProblems=p=>{const r={};(GF.problems[p]||[]).forEach(x=>{if(r[x.line]!=="err"){r[x.line]=x.sev==="error"?"err":"warn"}});return r};
})();
