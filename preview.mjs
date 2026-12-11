import { createServer } from 'node:http'
import { statSync, createReadStream } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { origin } from './src/layout.mjs'
const root = resolve('docs'),
  base = new URL(origin).pathname
const types = {
  '.html': 'text/html; charset=utf-8',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.vtt': 'text/vtt',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
}
createServer((req, res) => {
  try {
    const path = decodeURIComponent(
      new URL(req.url, 'http://localhost').pathname,
    )
    if (path === '/') {
      res.writeHead(302, { location: base })
      res.end()
      return
    }
    if (!path.startsWith(base)) throw Error()
    const file = resolve(
      root,
      path.slice(base.length) + (path.endsWith('/') ? 'index.html' : ''),
    )
    if (!file.startsWith(root + sep)) throw Error()
    const { size } = statSync(file)
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start = range ? +range[1] : 0,
      end = range?.[2] ? Math.min(+range[2], size - 1) : size - 1
    if (start > end) {
      res.writeHead(416)
      res.end()
      return
    }
    res.writeHead(range ? 206 : 200, {
      'Content-Type': types[extname(file)] || 'application/octet-stream',
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
      ...(range
        ? { 'Content-Range': 'bytes ' + start + '-' + end + '/' + size }
        : {}),
    })
    if (req.method === 'HEAD') res.end()
    else createReadStream(file, { start, end }).pipe(res)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(4387, '127.0.0.1', () => console.log('http://127.0.0.1:4387' + base))
