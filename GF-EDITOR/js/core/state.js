/* Workspace + settings state, saved in the browser (localStorage) */
const WS_KEY="gfwa-ws-v3",CFG_KEY="gfwa-cfg-v3";
const jget=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
GF.START={
"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My first page</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <h1>Hello, Green Fire!</h1>
  <p>Edit the code and watch this page change.</p>
  <button id="btn">Click me</button>
  <script src="js/script.js"><\/script>
</body>
</html>`,
"css/style.css":`body {
  font-family: sans-serif;
  text-align: center;
  padding: 40px;
  background: #f4fff8;
}

h1 {
  color: #1a8f50;
}`,
"js/script.js":`const button = document.getElementById("btn");

button.addEventListener("click", function () {
  console.log("You wrote JavaScript!");
  alert("You wrote JavaScript!");
});`};
GF.S={files:{},open:[],cur:null,dirty:new Set(),dirH:null,folded:new Set(),previewOpen:false,dirs:new Set(),others:new Set(),root:"",sel:""};
GF.cfg=Object.assign({theme:"fire",font:14,tab:2,autosave:true,autoclose:true,autocomplete:true,errorcheck:true,accent:"",name:"",toured:false},jget(CFG_KEY)||{});
(function(){const s=jget(WS_KEY)||jget("gfwa-ws-v2"),S=GF.S;
  if(s&&s.files&&Object.keys(s.files).length){S.files=s.files;S.open=s.open||[];S.cur=s.cur;S.dirs=new Set(s.dirs||[]);S.root=s.root||"";GF.returning=true}
  else{S.files={...GF.START};S.open=["index.html"];S.cur="index.html"}
  Object.keys(S.files).forEach(p=>{const a=p.split("/");for(let i=1;i<a.length;i++)S.dirs.add(a.slice(0,i).join("/"))});
  S.open=S.open.filter(p=>p in S.files);if(!(S.cur in S.files))S.cur=S.open[0]||null})();
GF.saveCfg=()=>{try{localStorage.setItem(CFG_KEY,JSON.stringify(GF.cfg))}catch(e){}};
GF.persist=(force,silent)=>{if(!force&&!GF.cfg.autosave)return true;const S=GF.S;
  try{localStorage.setItem(WS_KEY,JSON.stringify({files:S.files,open:S.open,cur:S.cur,dirs:[...S.dirs],root:S.root}));return true}
  catch(e){if(!silent)GF.toast("Browser storage is full. Download your project as ZIP.");return false}};
const hex3=h=>{h=h.replace("#","");const n=parseInt(h,16);return[n>>16,n>>8&255,n&255]},mixc=(c,t,p)=>c.map((v,i)=>Math.round(v+(t[i]-v)*p)),lum=c=>(.299*c[0]+.587*c[1]+.114*c[2])/255;
GF.applyCfg=()=>{const r=document.documentElement,st=r.style,cfg=GF.cfg;r.dataset.theme=cfg.theme;st.setProperty("--fs",cfg.font+"px");
  if(/^#[0-9a-f]{6}$/i.test(cfg.accent||"")){const c=hex3(cfg.accent),g=cfg.theme==="light"?mixc(c,[0,0,0],.2):mixc(c,[255,255,255],.35);
    st.setProperty("--green",cfg.accent);st.setProperty("--gold","rgb("+g+")");st.setProperty("--on-acc",lum(c)>.6?"#04110a":"#fff");st.setProperty("--on-gold",lum(g)>.6?"#201800":"#fff");st.setProperty("--hi","rgba("+c+",.14)")}
  else["--green","--gold","--on-acc","--on-gold","--hi"].forEach(k=>st.removeProperty(k));
  $("#ta").style.tabSize=$("#hl").style.tabSize=cfg.tab;$("#tabsz").textContent=cfg.tab;
  const m=$('meta[name=theme-color]');if(m)m.content=getComputedStyle(r).getPropertyValue("--bg").trim()||"#070d09"};
GF.setSaved=()=>{const S=GF.S;$("#saved").textContent=GF.cfg.autosave?(S.dirty.size?"Saving…":"✓ Auto saved "+GF.time()):(S.dirty.size?"● Unsaved changes":"✓ Saved "+GF.time())};
