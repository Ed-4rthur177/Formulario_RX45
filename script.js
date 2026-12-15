const $ = s => document.querySelector(s);
const aviso = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 3500); };

// brasas flutuando ao fundo
for (let i = 0; i < 24; i++) {
  const e = document.createElement('i'); e.className = 'ember';
  e.style.cssText = `--x:${Math.random() * 100}%;--s:${2 + Math.random() * 4}px;--d:${6 + Math.random() * 8}s;--dl:${-Math.random() * 10}s;--dx:${(Math.random() - .5) * 160}px`;
  $('#embers').appendChild(e);
}

// inclinação 3D nos cards de vantagens
function tilt(el, max, area = el) {
  if (!el || !area) return;
  const clamp = v => Math.min(1, Math.max(0, v));
  area.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width), y = clamp((e.clientY - r.top) / r.height);
    el.style.setProperty('--ry', (x - .5) * max * 2 + 'deg'); el.style.setProperty('--rx', (.5 - y) * max * 2 + 'deg');
    el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
  });
  area.addEventListener('mouseleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
}

// leão 3D interativo (arrastar + expressões faciais)
(() => {
  const lion = $('#lion3d');
  if (!lion) return;

  const moodBtns = document.querySelectorAll('.moods button');
  let dragging = false;
  let startX = 0, startY = 0;
  let rx = 0, ry = 0, startRx = 0, startRy = 0;
  let roarTimer;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function setMood(mood) {
    lion.classList.remove('mood-focus', 'mood-roar', 'mood-smirk');
    if (mood !== 'normal') lion.classList.add('mood-' + mood);
    moodBtns.forEach(b => b.classList.toggle('on', b.dataset.mood === mood));
  }

  lion.addEventListener('pointerdown', e => {
    dragging = true;
    lion.setPointerCapture(e.pointerId);
    lion.classList.add('dragging');
    startX = e.clientX;
    startY = e.clientY;
    startRx = rx;
    startRy = ry;
  });

  lion.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    ry = clamp(startRy + dx * 0.45, -40, 40);
    rx = clamp(startRx - dy * 0.45, -30, 30);

    lion.style.setProperty('--rx', rx + 'deg');
    lion.style.setProperty('--ry', ry + 'deg');

    if (Math.hypot(e.movementX, e.movementY) > 28) {
      setMood('roar');
      clearTimeout(roarTimer);
      roarTimer = setTimeout(() => setMood('normal'), 1100);
    }
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    lion.classList.remove('dragging');
    rx = 0;
    ry = 0;
    lion.style.setProperty('--rx', '0deg');
    lion.style.setProperty('--ry', '0deg');
  };

  lion.addEventListener('pointerup', endDrag);
  lion.addEventListener('pointercancel', endDrag);

  lion.addEventListener('dblclick', () => {
    setMood('roar');
    clearTimeout(roarTimer);
    roarTimer = setTimeout(() => setMood('normal'), 1400);
  });

  window.addEventListener('pointermove', e => {
    const r = lion.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const px = clamp((e.clientX - cx) / 70, -5, 5);
    const py = clamp((e.clientY - cy) / 70, -3, 3);
    lion.style.setProperty('--px', px.toFixed(1) + 'px');
    lion.style.setProperty('--py', py.toFixed(1) + 'px');
  });

  function autoBlink() {
    if (!lion.classList.contains('mood-roar')) {
      lion.classList.add('blink');
      setTimeout(() => lion.classList.remove('blink'), 150);
    }
    setTimeout(autoBlink, 3000 + Math.rando<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Painel da Liderança | RX E-Sports</title>
<link rel="icon" type="image/jpeg" href="img/RX06.jpeg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700&family=Kanit:ital,wght@1,800&display=swap" rel="stylesheet">
<style>
  :root{--gold:#ffb800;--gold2:#ffd84d;--deep:#8a5a00;--mut:#b8b8b8;--bg:#070707;--card:#12100a;--red:#ff4d4d;--green:#25d366}
  *{box-sizing:border-box;margin:0}
  body{min-height:100vh;background:radial-gradient(ellipse at 80% 0,#2b2000,transparent 50%),var(--bg);color:#fff;font:500 1rem/1.5 Barlow,'Segoe UI',sans-serif}
  h1,h2,h3,.brand,.btn{font-family:Kanit,Impact,sans-serif;font-style:italic;font-weight:800}

  /* Login */
  .login-wrap{min-height:100vh;display:grid;place-items:center;padding:1.5rem}
  .login-box{width:100%;max-width:410px;padding:2.2rem 1.8rem;border:1.5px solid rgba(255,184,0,.45);border-radius:12px;
    background:linear-gradient(160deg,#181408,#070707);box-shadow:0 24px 55px rgba(0,0,0,.8)}
  .login-box h1{font-size:1.9rem;text-transform:uppercase;margin-bottom:.3rem;color:var(--gold2)}
  .login-box p{color:var(--mut);margin-bottom:1.5rem;font-size:.95rem}
  .field{display:flex;flex-direction:column;gap:.35rem;margin-bottom:1rem}
  .field span{font-size:.9rem;font-weight:700;color:var(--gold2)}
  .field input,.toolbar input,.toolbar select{padding:.75rem .95rem;border:1px solid rgba(255,184,0,.35);border-radius:8px;
    background:#0d0d0d;color:#fff;font:500 1rem Barlow,'Segoe UI',sans-serif}
  .field input:focus,.toolbar input:focus,.toolbar select:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(255,184,0,.18)}
  .erro-login{margin-top:.9rem;color:var(--red);font-size:.92rem;font-weight:600;min-height:1.3em;text-align:center}

  /* Botões */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;padding:.75rem 1.35rem;border:0;border-radius:8px;cursor:pointer;
    text-decoration:none;font-size:.98rem;color:#111;background:linear-gradient(135deg,var(--gold2),var(--gold) 55%,#e58c00);
    box-shadow:0 4px 0 var(--deep);transition:transform .15s,opacity .2s}
  .btn:hover{transform:translateY(-2px)}
  .btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--deep)}
m() * 3000);
  }
  setTimeout(autoBlink, 2500);

  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => setMood(btn.dataset.mood));
  });

  document.querySelectorAll('[data-form]').forEach(btn => {
    btn.addEventListener('mouseenter', () => setMood('focus'));
    btn.addEventListener('mouseleave', () => setMood('normal'));
  });
})();

// ilustrações vetoriais exclusivas para os cards de vantagens
const iconesVantagens = [
  // 1. Troféu de Campeonato
  `<svg viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="16,14 9,14 11,27 18,30 18,26 14,24 13,18 17,18" fill="#ffb800"/>
    <polygon points="48,14 55,14 53,27 46,30 46,26 50,24 51,18 47,18" fill="#ffb800"/>
    <polygon points="18,10 32,10 32,41 24,38 20,28" fill="#ffe270"/>
    <polygon points="46,10 32,10 32,41 40,38 44,28" fill="#ffb800"/>
    <polygon points="32,16 35,22 41,23 36.5,27 37.5,33 32,30 26.5,33 27.5,27 23,23 29,22" fill="#141000"/>
    <polygon points="28,41 36,41 36,49 28,49" fill="#9c6200"/>
    <polygon points="21,49 43,49 46,55 18,55" fill="#ffd84d"/>
  </svg>`,

  // 2. Diamante & Prêmio em Dinheiro
  `<svg viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="20,12 44,12 56,26 32,54 8,26" fill="#ffb800"/>
    <polygon points="20,12 32,12 24,26 8,26" fill="#ffe885"/>
    <polygon points="32,12 44,12 40,26 24,26" fill="#ffd23f"/>
    <polygon points="44,12 56,26 40,26" fill="#d99200"/>
    <polygon points="8,26 24,26 32,54" fill="#e69d00"/>
    <polygon points="40,26 56,26 32,54" fill="#9c6200"/>
    <text x="32" y="40" text-anchor="middle" fill="#141000" font-family="Kanit,Impact,sans-serif" font-weight="900" font-style="italic" font-size="18">$</text>
  </svg>`,

  // 3. Caixa de Loot / Codiguin & Passes
  `<svg viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="10,22 32,11 54,22 32,33" fill="#ffe270"/>
    <polygon points="10,22 32,33 32,54 10,43" fill="#ffb800"/>
    <polygon points="54,22 32,33 32,54 54,43" fill="#9c6200"/>
    <polygon points="21,16.5 43,27.5 43,32 21,21" fill="#141000"/>
    <polygon points="27,31 37,31 39,38 32,43 25,38" fill="#141000"/>
    <polygon points="29,33 35,33 36,37 32,40 28,37" fill="#ffe270"/>
  </svg>`,

  // 4. Lâminas Cruzadas & Escudo RX
  `<svg viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="12,10 19,11 47,39 42,44 14,16" fill="#ffe270"/>
    <polygon points="40,46 49,37 52,40 43,49" fill="#9c6200"/>
    <polygon points="46,46 53,53 50,56 43,49" fill="#ffb800"/>
    <polygon points="52,10 45,11 17,39 22,44 50,16" fill="#ffb800"/>
    <polygon points="24,46 15,37 12,40 21,49" fill="#9c6200"/>
    <polygon points="18,46 11,53 14,56 21,49" fill="#ffe270"/>
    <polygon points="32,20 43,25 41,38 32,45 23,38 21,25" fill="#141000" stroke="#ffd84d" stroke-width="2"/>
    <polygon points="32,25 36,32 32,39 28,32" fill="#ffb800"/>
  </svg>`
];


// === CONFIGURAÇÃO DO SUPABASE ===
const SUPABASE_URL = 'https://squqhtfddbjcioelbxil.supabase.co';
const SUPABASE_KEY = 'sb_publishable_EXmpeGNaRXg2pSHBWaZBYg_E_wQmZ4m';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// lê ?guilda=XX na URL (se não houver, usa '06' como padrão)
const guildaAtual = new URLSearchParams(window.location.search).get('guilda') || '06';

// faz todos os botões do site rolarem até o formulário interno
document.querySelectorAll('[data-form]').forEach(a => {
  a.href = '#formulario';
  a.removeAttribute('target');
  a.removeAttribute('rel');
});

// carrega os textos e vantagens do db.json
fetch('db.json').then(r => r.json()).then(dados => {
  const g = dados.guilda;
  $('#chamada').textContent = g.chamada;
  $('#intro').textContent = g.intro;
  $('#vantagens').innerHTML = g.vantagens.map((v, i) => `<article class="card"><div class="ico">${iconesVantagens[i] || iconesVantagens[0]}</div><h3>${v.titulo}</h3><p>${v.texto}</p></article>`).join('');
  $('#passos').innerHTML = g.passos.map(p => `<li><h3>${p.titulo}</h3><p>${p.texto}</p></li>`).join('');
  document.querySelectorAll('.card').forEach(c => tilt(c, 10));
}).catch(() => aviso('Não foi possível carregar os dados da guilda.'));

// envia as respostas do formulário direto para o PostgreSQL no Supabase
const form = $('#form-rx');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('#btn-enviar');
    const status = $('#form-status');
    const dados = Object.fromEntries(new FormData(form).entries());

    const telLimpo = dados.whatsapp.replace(/\D/g, '');
    if (telLimpo.length < 10 || telLimpo.length > 11) {
      aviso('Informe o WhatsApp com DDD (ex: 11 99999-9999).');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Enviando...';
    status.textContent = '';

    const { error } = await db.from('inscricoes').insert([{
      guilda_id: guildaAtual,
      nome: dados.nome.trim(),
      idade: Number(dados.idade),
      nick: dados.nick.trim(),
      uid: dados.uid.trim(),
      level: Number(dados.level),
      patente: dados.patente.trim(),
      honras: Number(dados.honras),
      whatsapp: '+55' + telLimpo,
      plataforma: dados.plataforma,
      foco: dados.foco,
      ja_foi_rx: dados.jaFoiRx,
      coloca_tag: dados.colocaTag
    }]);

    if (error) {
      console.error(error);
      aviso('Erro ao enviar inscrição. Tente novamente.');
    } else {
      form.reset();
      status.textContent = 'Inscrição enviada com sucesso! Aguarde o contato da liderança.';
      aviso('Inscrição salva com sucesso!');
    }

    btn.disabled = false;
    btn.textContent = 'Enviar inscrição';
  });
}
