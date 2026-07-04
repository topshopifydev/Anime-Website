// Minimal static server for previewing dist/ over IPv4 (dev helper).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("dist");
const mime = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".webmanifest": "application/manifest+json",
  ".png": "image/png", ".svg": "image/svg+xml", ".xml": "application/xml",
  ".txt": "text/plain", ".moc3": "application/octet-stream", ".mp3": "audio/mpeg",
};

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";           // directory index
  const f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => {
    if (e) {                                         // fall back to <path>/index.html
      fs.readFile(path.join(f, "index.html"), (e2, d2) => {
        if (e2) { res.writeHead(404); return res.end("404"); }
        res.writeHead(200, { "Content-Type": "text/html" }); res.end(d2);
      });
      return;
    }
    res.writeHead(200, { "Content-Type": mime[path.extname(f)] || "application/octet-stream" });
    res.end(d);
  });
}).listen(4321, "127.0.0.1", () => console.log("dist on http://127.0.0.1:4321"));
