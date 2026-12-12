"""No-browser HTML checks against a local production build and mock REST server."""
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from html.parser import HTMLParser
from threading import Thread
from urllib.request import Request,urlopen
import json,os,subprocess,time
rows=[
 dict(id='00000000-0000-4000-8000-000000000001',title='Fixture Fibre publique Orange',category='internet',price_dh=349,download_speed_mbps=100,technology='FTTH',operators=dict(name='Orange'),source_url='https://boutique.orange.ma/',source_checked_at='2026-11-15',target_audience='individual'),
 dict(id='00000000-0000-4000-8000-000000000002',title='Fixture Mobile public Inwi',category='mobile',price_dh=90,operators=dict(name='inwi'),source_url='https://inwi.ma/',source_checked_at='2026-11-15',target_audience='individual'),
 dict(id='00000000-0000-4000-8000-000000000003',title='Fixture source non autorisée',category='internet',price_dh=50,operators=dict(name='Autre'),source_url='https://example.com/',source_checked_at='2026-11-15',target_audience='individual')]
class H(BaseHTTPRequestHandler):
 ready=True
 calls=0
 def do_GET(self):
  if self.path.startswith('/rest/v1/plans?'): type(self).calls+=1
  if not self.ready: self.send_error(503); return
  b=json.dumps(rows if self.path.startswith('/rest/v1/plans?') else []).encode()
  self.send_response(200);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(b)
class P(HTMLParser):
 def __init__(self,raw):
  super().__init__(convert_charrefs=True);self.c=[];self.links=[];self.title=[];self.readable=[];self.flags=[];self.feed(raw)
 def handle_starttag(self,t,a):
  a=dict(a);self.flags+=[t] if t in ('script','title') else []
  if t=='a':self.links.append(a.get('href',''))
  if t=='link' and a.get('rel')=='canonical':self.c.append(a.get('href'))
 def handle_endtag(self,t):
  if t in self.flags:self.flags.remove(t)
 def handle_data(self,d):
  if 'title' in self.flags:self.title.append(d)
  if 'script' not in self.flags:self.readable.append(d)
server=ThreadingHTTPServer(('127.0.0.1',49216),H);Thread(target=server.serve_forever,daemon=True).start()
env=dict(os.environ,NEXT_TELEMETRY_DISABLED='1',NEXT_PUBLIC_SUPABASE_URL='http://127.0.0.1:49216',NEXT_PUBLIC_SUPABASE_ANON_KEY='sb_publishable_fixture',NO_PROXY='127.0.0.1,localhost',no_proxy='127.0.0.1,localhost')
log=open('/tmp/mon-seo-next-smoke.log','w+')
def start():
 return subprocess.Popen(['./node_modules/.bin/next','start','--hostname','127.0.0.1','--port','49217'],env=env,stdout=log,stderr=subprocess.STDOUT)
def stop(process):
 process.terminate()
 process.wait(timeout=6)
p=start()
try:
 def fetch(path):
  with urlopen(Request('http://127.0.0.1:49217'+path,headers={'User-Agent':'Googlebot'}),timeout=12) as x:
   assert x.status==200
   return P(x.read().decode())
 def wait_ready():
  for _ in range(40):
   try: fetch('/robots.txt');return
   except OSError:time.sleep(.2)
  raise AssertionError('Next did not start')
 wait_ready()
 first=fetch('/offers')
 assert first.c==['https://monforfait.ma/offers'],first.c
 assert '/offres/'+rows[0]['id'] in first.links and '/offres/'+rows[1]['id'] in first.links
 assert '/offres/'+rows[2]['id'] not in first.links
 assert 'Offres Internet et mobile au Maroc' in ' '.join(first.title)
 filt=fetch('/offers?category=mobile&q=inwi&sort=price_desc')
 assert filt.c==first.c and '/offres/'+rows[1]['id'] in filt.links and '/offres/'+rows[0]['id'] not in filt.links
 cap=fetch('/offers?category=mobile&budget=80')
 assert cap.c==first.c and not any(x.startswith('/offres/') for x in cap.links)
 fib=fetch('/offers?category=internet&tech=fibre&budget=400')
 assert '/offres/'+rows[0]['id'] in fib.links and '/offres/'+rows[1]['id'] not in fib.links
 assert not any(x.startswith('/suivi/') for x in first.links+filt.links)
 assert H.calls==1,f'{H.calls} catalogue reads for four requests; expected one'
 # Restart for a cold instance while the backend is down; expiry is unit-tested.
 stop(p)
 H.ready=False
 p=start()
 wait_ready()
 bad=fetch('/offers')
 assert 'momentanément indisponibles' in ' '.join(bad.readable) and not any(x.startswith('/offres/') for x in bad.links)
 print('PASS : 4 requêtes HTML, 1 lecture catalogue, canonique, absence de sources non autorisées, filtres SSR et panne à froid.')
finally:
 if p.poll() is None: stop(p)
 server.shutdown()
