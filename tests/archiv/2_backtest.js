// Aufruf: node run.js <teil> <teile>  -> schreibt trades_<teil>.json; Rechenkern stammt unverändert aus index.html
const fs=require('fs'),h=fs.readFileSync(process.env.APP||require('path').join(__dirname,'../../index.html'),'utf8'),cut=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw a;return h.slice(i,j)};
const f=new Function(cut('const median=','const DAY=')+cut('const DAY=','function agg(')+cut('function profile(','function fineBars')+cut('function shapeOf','const profMode')+cut('const SESS=','const pc=')+cut('function btBase','let btOn')+';return{btRun,btBase}')();
const[,,k,n]=process.argv,out=[],DAY=864e5,HR=36e5,from=Date.UTC(2026,5,1),info=[];
const V={std:{slip:.0005,T:.00035,M:.00016},hoch:{slip:.002,T:.00035,M:.00016},ohne:{slip:0,T:0,M:0}};
fs.readdirSync('bin').filter(x=>x.endsWith('.f64')).sort().forEach((file,i)=>{if(i%n!=k)return;const s=file.slice(0,-4),b=fs.readFileSync('bin/'+file),a=new Float64Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),bars=[];
  for(let j=0;j<a.length;j+=7)if(!bars.length||a[j]>bars.at(-1).t)bars.push({t:a[j],o:a[j+1],h:a[j+2],l:a[j+3],c:a[j+4],v:a[j+5],q:a[j+6]});
  const m=new Map();for(const x of bars){const t=Math.floor(x.t/HR)*HR;m.set(t,(m.get(t)||0)+x.q)}const base=f.btBase(m);let ign=0;for(const x of bars)if(x.t>=from){const q=base(x.t);if(q&&x.c/x.o-1>=.03&&x.q>=10*q)ign++}
  const ix=new Map(bars.map((x,j)=>[x.t,j]));info.push({s,n:bars.length,ign,a:bars[0].t,z:bars.at(-1).t});
  for(const v in V)for(const t of f.btRun(bars,base,{from,hold:4*HR,zP:.03,zV:10,mode:'day',...V[v]})){const j=ix.get(t.t);let q=0;for(let y=Math.max(0,j-288);y<j;y++)q+=bars[y].q;out.push({v,s,...t,q24:q})}});
fs.writeFileSync(`trades_${k}.json`,JSON.stringify({out,info}))
