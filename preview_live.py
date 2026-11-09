import errno
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import URLError
from urllib.request import urlopen
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT / "public"
PAGE = PUBLIC / "index.html"
ADDRESS = ("127.0.0.1", 8000)
LOCAL_VERSION_URL = "http://127.0.0.1:8000/__preview_version"
RELOAD_SCRIPT = b'<script src="/__preview.js"></script>'
RELOAD_JS = b"""
(() => {
  let version;
  setInterval(async () => {
    try {
      const response = await fetch('/__preview_version', {cache: 'no-store'});
      const next = await response.text();
      if (version !== undefined && next !== version) location.reload();
      version = next;
    } catch (error) {
      console.warn('Anteprima: impossibile controllare gli aggiornamenti.', error);
    }
  }, 1000);
})();
"""


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC), **kwargs)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/__preview.js":
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(RELOAD_JS)))
            self.end_headers()
            self.wfile.write(RELOAD_JS)
            return

        if path == "/__preview_version":
            stat = PAGE.stat()
            body = f"{stat.st_mtime_ns}:{stat.st_size}".encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if path in ("/", "/index.html"):
            body = PAGE.read_bytes()
            marker = b"</body>"
            if marker in body:
                body = body.replace(marker, RELOAD_SCRIPT + marker, 1)
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        super().do_GET()


def is_current_preview_running():
    stat = PAGE.stat()
    expected_version = f"{stat.st_mtime_ns}:{stat.st_size}"
    try:
        with urlopen(LOCAL_VERSION_URL, timeout=2) as response:
            return response.read().decode("ascii") == expected_version
    except (OSError, URLError, UnicodeDecodeError):
        return False


if __name__ == "__main__":
    try:
        server = ThreadingHTTPServer(ADDRESS, PreviewHandler)
    except OSError as error:
        if error.errno == errno.EADDRINUSE and is_current_preview_running():
            print("L'anteprima aggiornata è già attiva sulla porta 8000.")
        else:
            raise
    else:
        print("Anteprima disponibile sulla porta 8000.")
        server.serve_forever()
