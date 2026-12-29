// Tiny static server over dist/ for the browser checks. Zero dependencies.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' }
export function serve(root) {
  const srv = http.createServer((q, s) => {
    let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname))
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(root, 'index.html')
    s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' })
    s.end(fs.readFileSync(f))
  })
  return new Promise((res) => srv.listen(0, '127.0.0.1', () => res({ srv, port: srv.address().port })))
}
