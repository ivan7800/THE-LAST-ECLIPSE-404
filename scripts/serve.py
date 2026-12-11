"""Local web launch with a stable save origin. Python 3 standard library."""
import os,webbrowser
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
os.chdir(Path(__file__).resolve().parents[1]/'dist')
class Local(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.headers.get("Host")!="127.0.0.1:8417":
   return self.send_error(403)
  super().do_GET()
 def list_directory(self,path):
  return self.send_error(404)
try:
 with ThreadingHTTPServer(('127.0.0.1',8417),Local) as server:
  url='http://127.0.0.1:8417/'
  print(url,' · Ctrl+C para terminar / to stop',flush=True)
  webbrowser.open(url)
  server.serve_forever()
except KeyboardInterrupt:
 pass
except OSError as err:
 print(err)
 raise SystemExit(1)
