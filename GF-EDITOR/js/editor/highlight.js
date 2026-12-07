/* Syntax colouring. Each rule: [regex, classes for capture groups 1..4] */
const JSK="const|let|var|function|return|if|else|for|while|new|class|import|from|export|async|await|true|false|null|undefined|this|switch|case|break|continue|try|catch|finally|throw|typeof|int|void|char|float|double|string|bool|public|private|static|include|using|namespace|std|echo";
GF.RX={
html:[/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"\n]*"|'[^'\n]*')|([\w-]+)(?==)/g,"ctsa"],
css:[/(\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')|(#[0-9a-fA-F]{3,8}\b|\b\d+\.?\d*(?:px|em|rem|%|vh|vw|s)?\b)|([\w-]+)(?=\s*:)/g,"csna"],
js:[new RegExp("(\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)|(\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`)|\\b("+JSK+")\\b|\\b(\\d+\\.?\\d*)\\b","g"),"cskn"],
py:[/(#.*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(def|class|import|from|return|if|elif|else|for|while|in|not|and|or|True|False|None|print|try|except|with|as|lambda|pass)\b|\b(\d+\.?\d*)\b/g,"cskn"]};
GF.highlight=(text,path)=>{const k=GF.KIND[GF.ext(path)],r=k&&GF.RX[k];let o=GF.esc(text);
  if(r)o=o.replace(r[0],function(m){for(let i=1;i<=4;i++)if(arguments[i]!==undefined)return`<span class="${r[1][i-1]}">${m}</span>`;return m});
  return o};
