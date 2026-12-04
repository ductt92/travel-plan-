// Serve the built page (out/) at http://localhost:8767/grinbit/, the path it has on the live site.
// Run `npm -w apps/grinbit run build` first.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/' || p === '/grinbit') { res.writeHead(302, { Location: '/grinbit/' }); return res.end(); }
  if (!p.startsWith('/grinbit/')) { res.writeHead(404); return res.end('not found'); }
  let f = path.join(OUT, p.slice('/grinbit'.length));
  if (!f.startsWith(OUT)) { res.writeHead(403); return res.end(); }
  if (f.endsWith(path.sep)) f = path.join(f, 'index.html');
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
    res.end(d);
  });
}).listen(8767, '127.0.0.1');
