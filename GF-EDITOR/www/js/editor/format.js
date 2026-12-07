/* "Format document": re-indents code. Does not change what the code does. */
GF.format=(text,path)=>{const k=GF.KIND[GF.ext(path)],u=" ".repeat(GF.cfg.tab);if(k!=="css"&&k!=="js"&&k!=="html")return null;
  const strip=l=>l.replace(/(["'`])(?:\\.|(?!\1).)*\1/g,"").replace(/\/\/.*$/,"").replace(/\/\*.*?\*\//g,"");
  const lines=text.replace(/\r/g,"").split("\n").map(l=>l.trim());let lvl=0,out=[],hd=0,inS=false;
  for(const raw of lines){if(!raw){out.push("");continue}
    if(k==="html"){const sm=/^<(script|style)\b/i.test(raw)&&!/<\/(script|style)>/i.test(raw);
      if(inS&&/^<\/(script|style)/i.test(raw)){inS=false;hd=0}
      if(inS){const s=strip(raw),cl=(s.match(/^[\]})]+/)||[""])[0].length;hd=Math.max(0,hd-cl);out.push(u.repeat(lvl+hd)+raw);hd+=(s.match(/[{(\[]/g)||[]).length-(s.match(/[})\]]/g)||[]).length+cl;hd=Math.max(0,hd);continue}
      const closes=(raw.match(/<\/[a-z][^>]*>/gi)||[]).length,opens=(raw.match(/<(?!\/|!|\?)([a-z][\w-]*)(?:[^<>]*[^\/<>])?>/gi)||[]).filter(t=>!GF.VOID.test(t.match(/<([\w-]+)/)[1])).length;
      const lead=/^<\//.test(raw)?1:0;lvl=Math.max(0,lvl-lead);out.push(u.repeat(lvl)+raw);lvl=Math.max(0,lvl+opens-(closes-lead));if(sm){inS=true;hd=0}
    }else{const s=strip(raw),cl=(s.match(/^[\]})]+/)||[""])[0].length;lvl=Math.max(0,lvl-cl);out.push(u.repeat(lvl)+raw);
      lvl=Math.max(0,lvl+(s.match(/[{(\[]/g)||[]).length-(s.match(/[})\]]/g)||[]).length+cl)}}
  return out.join("\n")};
