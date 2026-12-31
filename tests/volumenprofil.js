const h=require('fs').readFileSync(require('path').join(__dirname,'../index.html'),'utf8');const f=new Function(h.slice(h.indexOf('function profile('),h.indexOf('function fineBars'))+';return profile')();
const bars=[{l:0,h:10,v:100},{l:4,h:6,v:200},{l:5,h:5,v:7},{l:10,h:10,v:3}],p=f(bars,0,10,10);
console.log(p.v.join(' '),'Summe',p.sum,'POC',p.poc,'VA',p.val,p.vah);
console.log(Math.abs(p.sum-310)<1e-9&&p.v[4]===110&&p.v[5]===117&&p.v[9]===13&&p.poc===5.5&&p.val===4&&p.vah===6?'OK':'PRÜFEN');
console.log('leer:',f([],0,10,10),f(bars,5,5,10));
