import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('./app', import.meta.url));
const portArgument = process.argv.indexOf('--port');
const requestedPort = Number(process.argv[portArgument + 1]);
const port = portArgument >= 0 && Number.isInteger(requestedPort)
  && requestedPort > 0 && requestedPort <= 65535 ? requestedPort : 8080;

const mediaTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.json', 'application/json; charset=utf-8'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'],
]);

createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { allow: 'GET, HEAD' }).end();
    return;
  }

  let requestPath: string;
  try {
    requestPath = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Invalid request path');
    return;
  }

  const documentPath = requestPath.endsWith('/') ? requestPath + 'index.html' : requestPath;
  const file = resolve(site, '.' + documentPath);
  if (!file.startsWith(site + sep)) {
    response.writeHead(403).end('Outside the app directory');
    return;
  }

  let length: number;
  try {
    const fileInfo = statSync(file);
    if (!fileInfo.isFile()) throw new Error('Expected file');
    length = fileInfo.size;
  } catch {
    response.writeHead(404).end('File not found');
    return;
  }

  response.writeHead(200, {
    'content-type': mediaTypes.get(extname(file)) ?? 'application/octet-stream',
    'content-length': length,
    'cache-control': 'no-store',
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(file).on('error', () => response.destroy()).pipe(response);
}).listen(port, '127.0.0.1', () => {
  console.log(`Drop Ledger is ready at http://localhost:${port}`);
});
