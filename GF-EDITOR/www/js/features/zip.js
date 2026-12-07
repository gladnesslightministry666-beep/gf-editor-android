/* Download the whole project as a ZIP (built in the browser, nothing is uploaded) */
(function(){const T=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc=b=>{let c=~0;for(let i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return~c>>>0};
function make(ent){const enc=new TextEncoder(),parts=[],cd=[];let off=0;const d=new Date(),dt=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),dd=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  for(const[name,data]of ent){const n=enc.encode(name),c=crc(data),h=new DataView(new ArrayBuffer(30)),g=new DataView(new ArrayBuffer(46));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(10,dt,true);h.setUint16(12,dd,true);h.setUint32(14,c,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,n.length,true);
    parts.push(h.buffer,n,data);
    g.setUint32(0,0x02014b50,true);g.setUint16(4,20,true);g.setUint16(6,20,true);g.setUint16(8,0x0800,true);g.setUint16(12,dt,true);g.setUint16(14,dd,true);g.setUint32(16,c,true);g.setUint32(20,data.length,true);g.setUint32(24,data.length,true);g.setUint16(28,n.length,true);g.setUint32(42,off,true);
    cd.push(g.buffer,n);off+=30+n.length+data.length}
  const cs=cd.reduce((a,b)=>a+b.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,ent.length,true);e.setUint16(10,ent.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cd,e.buffer],{type:"application/zip"})}
GF.downloadZip=()=>{const enc=new TextEncoder(),ent=Object.entries(GF.S.files).map(([p,v])=>{
  if(GF.isImg(p)&&/^data:/.test(v)){const b=atob(v.split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return[p,u]}return[p,enc.encode(v)]});
  if(!ent.length){GF.toast("There are no files to download yet");return}
  const a=document.createElement("a");a.href=URL.createObjectURL(make(ent));a.download="green-fire-project.zip";a.click();GF.toast("Project downloaded as ZIP")};
$("#zp").onclick=GF.downloadZip;
})();
