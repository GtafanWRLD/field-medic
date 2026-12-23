// Local preview of docs/ at http://localhost:4319/field-medic/ (same path as on GitHub Pages).
const http = require("http"), fs = require("fs"), path = require("path");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json" };
const root = path.join(__dirname, "docs"), base = "/field-medic/", port = +process.env.PORT || 4319;
http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  if (!u.startsWith(base)) { r.writeHead(302, { location: base }); return r.end(); }
  const f = path.join(root, u.slice(base.length) || "index.html");
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end("not found"); }
  r.setHeader("content-type", types[path.extname(f)] || "application/octet-stream");
  r.setHeader("cache-control", "no-store");
  r.end(fs.readFileSync(f));
}).listen(port, () => console.log("http://localhost:" + port + base));
