const h=require('fs').readFileSync(require('path').join(__dirname,'../index.html'),'utf8'),cut=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw a;return h.slice(i,j)};
const f=new Function(cut('const median=','const DAY=')+cut('const DAY=','function agg(')+cut('function profile(','function fineBars')+cut('function shapeOf','const profMode')+cut('const SESS=','const pc=')+cut('function fpAdd','function fpLive')+cut('function fpBar','const nice=')+cut('function btBase','let btOn')+';return{btRun,btBase,btStat,fpAdd,fpBar}')();
let ok=1;const T=(n,c,i='')=>{ok&=!!c;console.log(c?'ok ':'FALSCH',n,i)};
// Footprint
const F={min:new Map(),from:null};for(const[T0,p,q,b]of[[0,100,1,0],[1,101,1,1],[2,101,3,1],[3,102,.1,0],[4,102,5,1],[60001,103,6,1],[60002,103,1,0]])f.fpAdd(F,{T:T0,p,q,buy:!!b});
const g=f.fpBar(F,0,3e5,1);T('Footprint Summen',g.B===101*4+510+618&&Math.abs(g.S-(100+10.2+103))<1e-9);T('Imbalance diagonal',g.im.get(101)===1&&g.im.get(102)===1&&g.im.get(103)===1&&g.up===3,JSON.stringify([...g.im]));T('POC je Kerze',g.poc===103);T('unvollständige Kerze ausgelassen',f.fpBar({...F,from:5e4},0,6e4,1)===null);
// Backtest-Kurs: ruhig, Zündung, Rückzug, Ausbruch
const D=864e5,t0=Date.UTC(2026,11,20)+6*36e5,mk=(after,brk)=>{const b=[];const add=(o,h,l,c,q)=>b.push({t:t0+b.length*3e5,o,h,l,c,v:q/c,q});for(let i=0;i<100;i++)add(100,100.1,99.9,100,1000);add(100,104.2,99.95,104,50000);add(104,106.2,103.9,106,40000);add(106,106.1,105.3,105.5,8000);add(105.5,105.8,104.9,105.2,6000);add(...(brk||[105.2,106.5,105.1,106.4,30000]));for(const z of after)add(...z);return b};
const m=new Map();for(let i=1;i<=25;i++)for(let k=0;k<24;k++)m.set(Date.UTC(2026,11,20)-i*D+k*36e5,12000);const base=f.btBase(m),o={from:0,slip:0,T:0,M:0,hold:4*36e5,zP:.03,zV:10,mode:'day'};
T('Basis 5 min',base(t0)===1000);
let r=f.btRun(mk([[106.4,108,106.3,107.8,9000],[107.8,109,107.7,108.8,9000]]),base,o);T('Gewinner: Einstieg 105,8, Stop 104,9, Ziel 107,6 = 2 R',r.length===1&&r[0].fill===105.8&&r[0].stop===104.9&&r[0].why==='Ziel'&&Math.abs(r[0].R-2)<1e-6,JSON.stringify(r[0]));
let w=f.btRun(mk([[106.4,106.5,104,104.2,9000],[104.2,120,104,119,9000]]),base,o);T('Verlierer = −1 R',w.length===1&&Math.abs(w[0].R+1)<1e-6);
let z=f.btRun(mk([[106,106,105.9,106,1000]],[105.2,108,104.5,107,3e4]),base,o);T('Stop und Ziel in einer Kerze zählt als Stop',z[0]?.why==='Stop');
let gp=f.btRun(mk([[103,103.5,102,103,9000]]),base,o);T('Kurslücke unter Stop: Ausstieg zum Eröffnungskurs',gp[0].ex===103&&gp[0].R<-3);
let fee=f.btRun(mk([[106.4,108,106.3,107.8,9000]]),base,{...o,T:.00035,M:.00016,slip:.0005})[0];const fl=105.8*1.0005,e=(107.6-fl-fl*.00035-107.6*.00016)/.9;T('Gebühren und Slippage',Math.abs(fee.R-e)<1e-6,fee.R.toFixed(3));
T('ohne Zündungsvolumen kein Trade',f.btRun(mk([[106.4,108,106.3,107.8,9000]]).map(b=>({...b,q:900})),base,o).length===0);
const full=mk([[106.4,106.6,106.3,106.5,9000],[106.5,108,106.3,107.8,9000]]),chg=full.map((b,i)=>i>105?{...b,h:b.h*1.3,l:b.l*.7}:b);const q1=f.btRun(full,base,o)[0],q2=f.btRun(chg,base,o)[0];T('kein Blick in die Zukunft: Einstieg unverändert',q1.t===q2.t&&q1.fill===q2.fill&&q1.stop===q2.stop&&q1.ok===q2.ok&&q1.form===q2.form);
const s=f.btStat([{R:2,why:'Ziel'},{R:-1,why:'Stop'},{R:-1,why:'Stop'},{R:2,why:'Ziel'}]);T('Statistik',s.a===.5&&s.sum===2&&s.pf===2&&s.dd===2&&s.ziel===50);
console.log(ok?'ALLE OK':'FEHLER');
