from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
PAGE = ROOT / "index.html"
RELOAD_SCRIPT = b"""<script>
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
</script>"""


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        path = urlsplit(self.path).path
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


if __name__ == "__main__":
    address = ("0.0.0.0", 8000)
    print("Anteprima disponibile sulla porta 8000.")
    ThreadingHTTPServer(address, PreviewHandler).serve_forever()
