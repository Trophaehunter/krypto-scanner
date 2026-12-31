const fs=require('fs'),h=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const src=h.slice(h.indexOf('const DAY='),h.indexOf('const multi=b=>'));const f=new Function(src+';return relVol')();
const D=864e5,H=36e5,d0=Date.UTC(2026,11,31),now=d0+7.9*H,hrs=[];for(let i=20;i>=1;i--)for(let k=0;k<24;k++)hrs.push({t:d0-i*D+k*H,q:k===7?2400:1200});
// bis 07:54: 7*1200+0.9*2400=10560; 5 min in Stunde 7: 200
const v=f(hrs,21120,8800,now);console.log(v,Math.abs(v.today-2)<1e-9&&Math.abs(v.five-44)<1e-9?'OK':'FALSCH');
console.log('neu:',f(hrs.slice(-72),1,1,now),'kurz nach Mitternacht:',f(hrs,1,1,d0+6e5).today);
