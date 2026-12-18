const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const port = Number(process.env.PORT || 4173);
const cliffOrigin = 'https://watchcliff.com';
const novelaplayOrigin = 'https://novelaplay.app';
const youtubeOrigin = 'https://www.youtube.com';
const hitwoOrigin = 'https://xkhuyu.top';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, {'Cache-Control': 'no-store', ...headers});
  res.end(body);
}

async function proxyCliff(req, res, url) {
  const targetPath = url.pathname.replace(/^\/api\/cliff/, '/api');
  const target = new URL(`${targetPath}${url.search}`, cliffOrigin);
  try {
    const response = await fetch(target, {headers: {Accept: 'application/json'}, redirect: 'follow'});
    const body = await response.arrayBuffer();
    send(res, response.status, Buffer.from(body), {'Content-Type': response.headers.get('content-type') || 'application/json; charset=utf-8'});
  } catch (error) {
    console.error('CLIFF proxy error:', error.message);
    send(res, 502, JSON.stringify({error: 'CLIFF 暂时无法连接'}), {'Content-Type': 'application/json; charset=utf-8'});
  }
}

async function proxyNovelaplay(req, res, url) {
  const rest = url.pathname.replace(/^\/api\/novelaplay/, '');
  const target = rest.startsWith('/search')
    ? `https://r.jina.ai/http://novelaplay.app/zh/search${url.search}`
    : `${novelaplayOrigin}/zh${rest}${url.search}`;
  try {
    const response = await fetch(target, {headers: {Accept: 'application/json, text/html'}, redirect: 'follow'});
    const body = await response.arrayBuffer();
    send(res, response.status, Buffer.from(body), {'Content-Type': response.headers.get('content-type') || 'text/html; charset=utf-8'});
  } catch (error) {
    console.error('NovelaPlay proxy error:', error.message);
    send(res, 502, JSON.stringify({error: 'NovelaPlay 暂时无法连接'}), {'Content-Type': 'application/json; charset=utf-8'});
  }
}

async function proxyYoutube(req, res, url) {
  const rest = url.pathname.replace(/^\/api\/youtube/, '');
  const target = `${youtubeOrigin}${rest}${url.search}`;
  try {
    const response = await fetch(target, {headers: {Accept: 'text/html, application/atom+xml', 'User-Agent': 'Mozilla/5.0'}, redirect: 'follow'});
    const body = await response.arrayBuffer();
    send(res, response.status, Buffer.from(body), {'Content-Type': response.headers.get('content-type') || 'text/html; charset=utf-8'});
  } catch (error) {
    console.error('YouTube proxy error:', error.message);
    send(res, 502, JSON.stringify({error: 'YouTube 暂时无法连接'}), {'Content-Type': 'application/json; charset=utf-8'});
  }
}

async function proxyHitwo(req, res, url) {
  const rest = url.pathname.replace(/^\/api\/hitwo/, '');
  const target = `${hitwoOrigin}${rest}${url.search}`;
  try {
    const response = await fetch(target, {headers: {Accept: 'text/html', 'User-Agent': 'Mozilla/5.0'}, redirect: 'follow'});
    const body = await response.arrayBuffer();
    send(res, response.status, Buffer.from(body), {'Content-Type': response.headers.get('content-type') || 'text/html; charset=utf-8'});
  } catch (error) {
    console.error('HiTwo proxy error:', error.message);
    send(res, 502, JSON.stringify({error: 'HiTwo 暂时无法连接'}), {'Content-Type': 'application/json; charset=utf-8'});
  }
}

function serveStatic(req, res, url) {
  let requestPath = decodeURIComponent(url.pathname);
  if (requestPath === '/') requestPath = '/index.html';
  const filePath = path.resolve(root, `.${requestPath}`);
  if (!filePath.startsWith(root + path.sep)) return send(res, 403, 'Forbidden');
  fs.readFile(filePath, (error, body) => {
    if (error) return send(res, 404, 'Not found');
    send(res, 200, body, {'Content-Type': mime[path.extname(filePath).toLowerCase()] || 'application/octet-stream'});
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || `127.0.0.1:${port}`}`);
  if (url.pathname.startsWith('/api/cliff/')) return proxyCliff(req, res, url);
  if (url.pathname.startsWith('/api/novelaplay/')) return proxyNovelaplay(req, res, url);
  if (url.pathname.startsWith('/api/youtube/')) return proxyYoutube(req, res, url);
  if (url.pathname.startsWith('/api/hitwo/')) return proxyHitwo(req, res, url);
  serveStatic(req, res, url);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`剧迹本地服务：http://127.0.0.1:${port}/`);
  console.log('CLIFF 同源转发：/api/cliff/*');
  console.log('NovelaPlay 同源转发：/api/novelaplay/*');
  console.log('YouTube 同源转发：/api/youtube/*');
  console.log('HiTwo 同源转发：/api/hitwo/*');
});
