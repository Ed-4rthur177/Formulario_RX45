const http = require('http'), fs = require('fs'), path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = fs.existsSync(path.join(__dirname, 'public')) ? path.join(__dirname, 'public') : __dirname;
const BLOQUEADOS = new Set(['server.js', 'package.json', 'package-lock.json']);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8'
};

const send = (res, code, body, type = 'text/plain; charset=utf-8') => {
  res.writeHead(code, { 'Content-Type': type });
  res.end(body);
};

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/guilda' && req.method === 'GET') {
    try {
      const db = JSON.parse(fs.readFileSync(path.join(__dirname, 'db.json'), 'utf8'));
      return send(res, 200, JSON.stringify(db.guilda), MIME['.json']);
    } catch {
      return send(res, 500, JSON.stringify({ erro: 'Não foi possível ler o db.json' }), MIME['.json']);
    }
  }

  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'Requisição inválida'); }
  const limpo = rel === '/' ? 'index.html' : rel.replace(/^\/+/, '');
  if (BLOQUEADOS.has(path.basename(limpo))) return send(res, 403, 'Acesso negado');

  const file = path.normalize(path.join(PUBLIC, limpo));
  if (!file.startsWith(PUBLIC)) return send(res, 403, 'Acesso negado');

  fs.readFile(file, (err, data) =>
    err ? send(res, 404, 'Página não encontrada')
        : send(res, 200, data, MIME[path.extname(file)] || 'application/octet-stream')
  );
}).listen(PORT, () => console.log(`RX 06 no ar: http://localhost:${PORT}`));
