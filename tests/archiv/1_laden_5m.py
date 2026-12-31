# Lädt 5-Minuten-Kerzen aller USDT-Futures aus dem öffentlichen Binance-Archiv nach ./bin
import urllib.parse as up,urllib.request as u,re,zipfile,io,sys,os,time
from array import array
from concurrent.futures import ThreadPoolExecutor
B='https://s3-ap-northeast-1.amazonaws.com/data.binance.vision';P='data/futures/um/monthly/klines/';MON=[f'2026-{m:02d}' for m in range(5,12)]
def get(url):
    for i in range(5):
        try: return u.urlopen(url,timeout=40).read()
        except u.HTTPError as e:
            if e.code==404: return None
            err=e
        except Exception as e: err=e
        time.sleep(1+i*2)
    raise err
syms=[];m=''
while True:
    x=get(f'{B}?delimiter=/&prefix={P}&marker={m}').decode();syms+=re.findall(r'<CommonPrefixes><Prefix>'+P+r'([^<]+)/</Prefix>',x)
    if '<IsTruncated>true' not in x: break
    m=re.search('<NextMarker>([^<]+)',x)[1]
syms=[s for s in syms if s.endswith('USDT')]
os.makedirs('bin',exist_ok=True)
print('Symbole im Archiv',len(syms),flush=True);n=[0,0,0]
def one(s):
    f=f'bin/{s}.f64'
    if os.path.exists(f): return
    a=array('d');k=0
    for mo in MON:
        z=get(f'{B}/{P}{up.quote(s)}/5m/{up.quote(s)}-5m-{mo}.zip')
        if z is None: continue
        k+=1;zz=zipfile.ZipFile(io.BytesIO(z))
        for l in zz.read(zz.namelist()[0]).decode().splitlines():
            c=l.split(',')
            if not c[0].isdigit(): continue
            t=int(c[0]);t=t//1000 if t>1e14 else t
            a.extend((t,float(c[1]),float(c[2]),float(c[3]),float(c[4]),float(c[5]),float(c[7])))
    n[1]+=k
    if a:
        with open(f+'.t','wb') as h:a.tofile(h)
        os.replace(f+'.t',f);n[0]+=1
def safe(s):
    try: one(s)
    except Exception as e: n[2]+=1;print('Fehler',s,e,flush=True)
with ThreadPoolExecutor(24) as ex:list(ex.map(safe,syms))
print('fertig: Symbole mit Daten',n[0],'Monatsdateien',n[1],'Fehler',n[2])
