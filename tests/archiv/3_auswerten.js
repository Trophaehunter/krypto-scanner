const fs=require('fs');let all=[],info=[];for(let k=0;k<4;k++){const j=JSON.parse(fs.readFileSync(`trades_${k}.json`));all.push(...j.out);info.push(...j.info)}all.sort((a,b)=>a.t-b.t);
let r=12345;const R=()=>(r=(r*16807)%2147483647)/2147483647,DAY=864e5;
function st(l){const n=l.length;if(!n)return'0 Trades';const S=l.reduce((s,t)=>s+t.R,0),a=S/n,g=new Map();for(const t of l){const d=Math.floor(t.t/DAY),x=g.get(d)||[0,0];x[0]+=t.R;x[1]++;g.set(d,x)}const G=[...g.values()],B=[];for(let i=0;i<2000;i++){let s=0,c=0;for(let j=0;j<G.length;j++){const x=G[Math.floor(R()*G.length)];s+=x[0];c+=x[1]}B.push(s/c)}B.sort((x,y)=>x-y);
 const w=l.filter(t=>t.R>0).reduce((s,t)=>s+t.R,0);let e=0,h=0,dd=0;for(const t of l){e+=t.R;h=Math.max(h,e);dd=Math.max(dd,h-e)}const p=y=>(l.filter(t=>t.why===y).length/n*100).toFixed(0)+'%';
 return`n=${n} Ziel ${p('Ziel')} Stop ${p('Stop')} Zeit ${p('Zeit')} | Ø ${a.toFixed(3)} R [${B[50].toFixed(3)} .. ${B[1949].toFixed(3)}] | Summe ${S.toFixed(0)} R | PF ${(w/(w-S)).toFixed(2)} | Rückgang ${dd.toFixed(0)} R`}
const p=(n,l)=>console.log(n.padEnd(34),st(l)),A=v=>all.filter(t=>t.v===v),s=A('std');
console.log('Symbole',info.length,'Zündungen (Kerzen)',info.reduce((a,x)=>a+x.ign,0),'davon nicht bis Ende Nov gehandelt',info.filter(x=>x.z<Date.UTC(2026,10,30)).length,'| Coins mit Trades',new Set(s.map(t=>t.s)).size);
p('Alle, Standard',s);p('Slippage 0,2 %',A('hoch'));p('ohne Kosten',A('ohne'));
p('Profil passt',s.filter(t=>t.ok===1));p('Profil offen',s.filter(t=>t.ok===0));p('Profil dagegen',s.filter(t=>t.ok===-1));
p('Umsatz 24h >= 1 Mio (wie live)',s.filter(t=>t.q24>=1e6));
const mid=Date.UTC(2026,8,1);p('Jun-Aug',s.filter(t=>t.t<mid));p('Sep-Nov',s.filter(t=>t.t>=mid));
for(let m=5;m<11;m++)p('Monat '+(m+1),s.filter(t=>new Date(t.t).getUTCMonth()===m));
console.log('-- Stopabstand (explorativ)');const w=t=>1-t.stop/t.fill;for(const[a,b]of[[0,.005],[.005,.01],[.01,.02],[.02,.04],[.04,1]]){p(`Stop ${a*100}-${b*100} %`,s.filter(t=>w(t)>=a&&w(t)<b));p('   ohne Kosten',A('ohne').filter(t=>w(t)>=a&&w(t)<b))}
console.log('-- Formen');for(const k of['P','b','D','Tu','Td','B','?'])p(k,s.filter(t=>t.form===k));
const c={};for(const t of s)c[t.s]=(c[t.s]||0)+1;console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,12).join(' '));
