// Local preview that mirrors the nginx rules: folder redirects, real 404s, gzip and the same CSP.
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' }
export const CSP = "default-src 'none'; script-src 'self' https://*.googletagmanager.com; style-src 'self'; img-src 'self' https://*.google-analytics.com https://*.googletagmanager.com; connect-src https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com; font-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"

export function serve (dir, port) {
  const base = path.resolve(root, dir)
  const server = http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://x')
    let p
    try { p = decodeURIComponent(u.pathname) } catch { res.writeHead(400).end(); return }
    let file = path.join(base, p)
    let code = 200
    if (file !== base && !file.startsWith(base + path.sep)) { res.writeHead(403).end(); return }
    if (p.endsWith('/index.html')) { res.writeHead(301, { Location: p.slice(0, -10) + u.search }).end(); return }
    if (p === '/404.html') { file = path.join(base, 'none') }
    let st = await fs.stat(file).catch(() => null)
    if (st?.isDirectory()) {
      if (!p.endsWith('/')) { res.writeHead(301, { Location: p + '/' + u.search }).end(); return }
      file = path.join(file, 'index.html'); st = await fs.stat(file).catch(() => null)
    }
    if (!st) { file = path.join(base, '404.html'); code = 404 }
    let body = await fs.readFile(file)
    const ext = path.extname(file)
    const h = { 'Content-Type': types[ext] || 'application/octet-stream', 'Content-Security-Policy': CSP, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Cache-Control': 'no-cache' }
    if (/html|css|js|svg|xml|txt/.test(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) { body = zlib.gzipSync(body); h['Content-Encoding'] = 'gzip' }
    h['Content-Length'] = body.length
    res.writeHead(code, h).end(req.method === 'HEAD' ? undefined : body)
  })
  return new Promise((resolve, reject) => { server.on('error', reject); server.listen(port, 'localhost', () => resolve(server)) })
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [dir = 'dist', port = '4173'] = process.argv.slice(2)
  await serve(dir, +port)
  console.log(`Serving ${dir} at http://localhost:${port}/`)
}
