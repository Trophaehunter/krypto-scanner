// Dieselben Einstiege, Verlauf minutengenau. pess: bei Zweifel innerhalb einer Minute Verlust, opt: bei Zweifel Gewinn
const fs=require('fs');let T=[];for(let k=0;k<4;k++)T.push(...JSON.parse(fs.readFileSync(`trades_${k}.json`)).out.filter(t=>t.v==='std'));T.sort((a,b)=>a.t-b.t);
const C=new Map(),day=t=>new Date(t).toISOString().slice(0,10),load=(s,d)=>{const k=s+'_'+d;if(!C.has(k)){if(C.size>400)C.clear();let r=[];try{r=fs.readFileSync(`m1/${k}.csv`,'utf8').split('\n').filter(l=>/^\d/.test(l)).map(l=>l.split(',').slice(0,5).map(Number))}catch{}C.set(k,r)}return C.get(k)};
const HR=36e5,cost={std:.0005,hoch:.002,ohne:0},res={};let kein=0,frueh=0;
for(const t of T){const d1=day(t.t),d2=day(t.t+4*HR),m=[...load(t.s,d1),...(d2!==d1?load(t.s,d2):[])].filter(x=>x[0]>=t.t&&x[0]<t.t+4*HR);
 const r0=(t.ziel-t.stop)/3,E=t.stop+r0;let i=m.findIndex(x=>x[2]>E);if(!m.length||i<0||m[i][0]>=t.t+3e5){kein++;continue}
 let stop=t.stop;for(let j=0;j<i;j++)stop=Math.min(stop,m[j][3]);if(stop<t.stop)frueh++;const ro=E-stop,ziel=E+2*ro,raw=Math.max(m[i][1],E);if(raw>=ziel)continue;
 for(const art of['pess','opt']){let ex=null,why='Zeit';for(let j=i;j<m.length;j++){const x=m[j],S=x[3]<=stop,Z=x[2]>=ziel;if(j===i&&art==='opt'){if(Z){ex=ziel;why='Ziel';break}if(x[4]<=stop){ex=stop;why='Stop';break}continue}
    if(S&&!(Z&&art==='opt')){ex=j>i?Math.min(stop,x[1]):stop;why='Stop';break}if(Z){ex=ziel;why='Ziel';break}}
  if(ex==null)ex=m.at(-1)[4];
  for(const c in cost){const sl=cost[c],fT=c==='ohne'?0:.00035,fM=c==='ohne'?0:.00016,fill=raw*(1+sl),x=why==='Ziel'?ex:ex*(1-sl);(res[art+' '+c]??=[]).push({...t,fill,stop,why,R:(x-fill-fill*fT-x*(why==='Ziel'?fM:fT))/ro})}}}
console.log('Trades',T.length,'ohne Minutendaten',kein,'Stop vor Ausbruch tiefer gesetzt',frueh);
const src=fs.readFileSync(require('path').join(__dirname,'3_auswerten.js'),'utf8'),st=new Function(src.slice(src.indexOf('let r=12345'),src.indexOf('const p=(n,l)'))+';return st')();const p=(n,l)=>console.log(n.padEnd(30),st(l)),mid=Date.UTC(2026,8,1);
for(const k in res)p(k,res[k]);for(const a of['pess','opt']){const s=res[a+' std'];p(a+' Jun-Aug',s.filter(t=>t.t<mid));p(a+' Sep-Nov',s.filter(t=>t.t>=mid));p(a+' Profil passt',s.filter(t=>t.ok===1));p(a+' Profil offen',s.filter(t=>t.ok===0));p(a+' Profil dagegen',s.filter(t=>t.ok===-1))}
