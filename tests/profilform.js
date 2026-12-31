const h=require('fs').readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const f=new Function(h.slice(h.indexOf('function profile('),h.indexOf('function fineBars'))+h.slice(h.indexOf('function shapeOf'),h.indexOf('const profMode'))+';return{profile,shapeOf,advise}')();
let r=11;const R=()=>(r=(r*16807)%2147483647)/2147483647,G=(m,s)=>m+s*Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.283*R());
const mk=(fn,o,c)=>{const b=[];for(let i=0;i<1440;i++){const p=Math.min(109.8,Math.max(100.2,fn(i/1440)));b.push({l:p-.1,h:p+.1,v:1+R()})}b.push({l:100,h:100.1,v:.1},{l:109.9,h:110,v:.1});const p=f.profile(b,100,110,60);return{...p,lo:100,hi:110,shape:f.shapeOf(p,o,c,100,110)}};
const T={P:mk(t=>t<.2?100+t*40:G(108,.8),100.5,108),b:mk(t=>t<.2?110-t*40:G(102,.8),109.5,102),D:mk(()=>G(105,1.5),105,105.2),Tu:mk(t=>100.3+t*9.3+G(0,.3),100.3,109.6),Td:mk(t=>109.6-t*9.3+G(0,.3),109.6,100.3),B:mk(t=>t<.5?G(102,.6):G(108,.6),102,108)};
let ok=1;for(const k in T){const g=T[k].shape.k;ok&=g===k;console.log(k,'->',g,'VAL/POC/VAH',[T[k].val,T[k].poc,T[k].vah].map(v=>v.toFixed(1)).join(' / '))}
const F=v=>v.toFixed(1),go={state:'go',entry:109,stop:108};
const chk=[[T.P,109.7,go,1],[T.P,107,go,0],[T.P,101,null,-1],[T.b,102,null,0],[T.b,100.1,go,-1],[T.b,107,null,1],[T.D,105,go,0],[T.D,109,{state:'wait',entry:109},1],[T.Td,108,go,-1],[T.Tu,109,null,1],[T.B,108,go,1],[T.B,102,go,-1]];
for(const[p,x,s,e]of chk){const a=f.advise(p,x,s,F);ok&=a.ok===e;console.log(a.ok===e?'ok ':'FALSCH',p.shape.k,x,'|',a.t,'|',a.why)}console.log(ok?'ALLE OK':'FEHLER');
