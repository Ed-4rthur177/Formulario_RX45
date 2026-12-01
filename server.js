// Servidor sem dependências: serve a pasta /public e a API JSON (/api/guilda) lida do db.json
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const send = (res, code, body, type = 'text/plain; charset=utf-8') => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/guilda' && req.method === 'GET') {
    try { // lê a cada requisição: editou o db.json, é só recarregar a página
      const db = JSON.parse(fs.readFileSync(path.join(__dirname, 'db.json'), 'utf8'));
      return send(res, 200, JSON.stringify(db.guilda), MIME['.json']);
    } catch (e) { return send(res, 500, JSON.stringify({ erro: 'Não foi possível ler o db.json' }), MIME['.json']); }
  }
  let rel; try { rel = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'Requisição inválida'); }
  const file = path.normalize(path.join(PUBLIC, rel === '/' ? 'index.html' : rel));
  if (!file.startsWith(PUBLIC)) return send(res, 403, 'Acesso negado');
  fs.readFile(file, (err, data) => err ? send(res, 404, 'Página não encontrada') : send(res, 200, data, MIME[path.extname(file)] || 'application/octet-stream'));
}).listen(PORT, () => console.log(`RX 45 no ar: http://localhost:${PORT}`));
