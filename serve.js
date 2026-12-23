import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { build } from './build.js';

const root = resolve('dist');
const types = { '.js':'text/javascript', '.html':'text/html', '.css':'text/css', '.svg':'image/svg+xml', '.xml':'application/xml', '.woff2':'font/woff2', '.webp':'image/webp', '.jpg':'image/jpeg', '.png':'image/png', '.mp4':'video/mp4', '.pdf':'application/pdf', '.txt':'text/plain' };
build();
const server = createServer((req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + path);
    if (!file.startsWith(root + sep) && file !== root) throw Error();
    if (path.endsWith('/')) build();
    if (statSync(file).isDirectory() && !path.endsWith('/')) {
      res.writeHead(301, { Location: encodeURI(path) + '/' }).end();
      return;
    }
    const target = path.endsWith('/') ? resolve(file, 'index.html') : file;
    const data = readFileSync(target);
    res.writeHead(200, {'Content-Type': types[extname(target)] || 'application/octet-stream', 'Cache-Control':'no-store'}).end(data);
  } catch {
    res.writeHead(404, {'Content-Type':'text/html'}).end(readFileSync('dist/404.html'));
  }
});

const host = '127.0.0.1';
let port = 4321;
function onStartupError(error) {
  if (error.code === 'EADDRINUSE' && port < 4331) {
    console.log(`Port ${port} is busy. Trying ${port + 1}...`);
    server.listen(++port, host);
    return;
  }
  console.error(`Could not start the preview server: ${error.message}`);
  process.exitCode = 1;
}
server.on('error', onStartupError);
server.once('listening', () => {
  server.off('error', onStartupError);
  console.log(`http://${host}:${server.address().port}/`);
});
server.listen(port, host);
