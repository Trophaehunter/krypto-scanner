# Lädt Minutenkerzen der Handelstage nach ./m1
import os,json,urllib.request as u,urllib.parse as up,zipfile,io,time,datetime as dt,pickle
from concurrent.futures import ThreadPoolExecutor
B='https://s3-ap-northeast-1.amazonaws.com/data.binance.vision/data/futures/um/daily/klines';need=set();os.makedirs('m1',exist_ok=True)
for k in range(4):
    for t in json.load(open(f'trades_{k}.json'))['out']:
        if t['v']=='std':
            for x in (t['t'],t['t']+4*36e5): need.add((t['s'],dt.datetime.fromtimestamp(x/1000,dt.timezone.utc).strftime('%Y-%m-%d')))
print('Dateien',len(need),flush=True);miss=[]
def one(a):
    s,d=a;q=up.quote(s)
    for i in range(5):
        try: z=u.urlopen(f'{B}/{q}/1m/{q}-1m-{d}.zip',timeout=30).read();break
        except u.HTTPError as e:
            if e.code==404: miss.append(a);return
        except Exception: pass
        time.sleep(1+i)
    else: miss.append(a);return
    zz=zipfile.ZipFile(io.BytesIO(z));open(f'm1/{s}_{d}.csv','wb').write(zz.read(zz.namelist()[0]))
with ThreadPoolExecutor(32) as ex:list(ex.map(one,sorted(need)))
print('fertig, fehlend',len(miss))
