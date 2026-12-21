const $ = s => document.querySelector(s);
const aviso = msg => {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove('on'), 3500);
};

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
    setTimeout(autoBlink, 3000 + Math.random() * 3000);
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
  `<svg viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="16,14 9,14 11,27 18,30 18,26 14,24 13,18 17,18" fill="#ffb800"/>
    <polygon points="48,14 55,14 53,27 46,30 46,26 50,24 51,18 47,18" fill="#ffb800"/>
    <polygon points="18,10 32,10 32,41 24,38 20,28" fill="#ffe270"/>
    <polygon points="46,10 32,10 32,41 40,38 44,28" fill="#ffb800"/>
    <polygon points="32,16 35,22 41,23 36.5,27 37.5,33 32,30 26.5,33 27.5,27 23,23 29,22" fill="#141000"/>
    <polygon points="28,41 36,41 36,49 28,49" fill="#9c6200"/>
    <polygon points="21,49 43,49 46,55 18,55" fill="#ffd84d"/>
  </svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="20,12 44,12 56,26 32,54 8,26" fill="#ffb800"/>
    <polygon points="20,12 32,12 24,26 8,26" fill="#ffe885"/>
    <polygon points="32,12 44,12 40,26 24,26" fill="#ffd23f"/>
    <polygon points="44,12 56,26 40,26" fill="#d99200"/>
    <polygon points="8,26 24,26 32,54" fill="#e69d00"/>
    <polygon points="40,26 56,26 32,54" fill="#9c6200"/>
    <text x="32" y="40" text-anchor="middle" fill="#141000" font-family="Kanit,Impact,sans-serif" font-weight="900" font-style="italic" font-size="18">$</text>
  </svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="10,22 32,11 54,22 32,33" fill="#ffe270"/>
    <polygon points="10,22 32,33 32,54 10,43" fill="#ffb800"/>
    <polygon points="54,22 32,33 32,54 54,43" fill="#9c6200"/>
    <polygon points="21,16.5 43,27.5 43,32 21,21" fill="#141000"/>
    <polygon points="27,31 37,31 39,38 32,43 25,38" fill="#141000"/>
    <polygon points="29,33 35,33 36,37 32,40 28,37" fill="#ffe270"/>
  </svg>`,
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

// === COPIAR ID DA GUILDA (2066933007) ===
const btnCopiarId = $('#btn-copiar-id');
if (btnCopiarId) {
  btnCopiarId.addEventListener('click', async () => {
    const idGuilda = '2066933007';
    try {
      await navigator.clipboard.writeText(idGuilda);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = idGuilda;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const textoOriginal = btnCopiarId.textContent;
    btnCopiarId.textContent = 'Copiado ✓';
    aviso('ID 2066933007 copiado! Busque no Free Fire e envie convite.');
    setTimeout(() => { btnCopiarId.textContent = textoOriginal; }, 2200);
  });
}

// === ALTERNAR ENTRE FORMULÁRIO GERAL E GUERRA DE GUILDAS ===
const tabs = document.querySelectorAll('.form-tab');
const formGeral = $('#form-rx');
const formGG = $('#form-gg');

function ativarAba(tipo) {
  const isGG = tipo === 'gg';
  tabs.forEach(t => {
    const ativo = t.dataset.tab === tipo;
    t.classList.toggle('active', ativo);
    t.setAttribute('aria-selected', String(ativo));
  });
  if (formGeral) formGeral.classList.toggle('hidden-form', isGG);
  if (formGG) formGG.classList.toggle('hidden-form', !isGG);
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => ativarAba(tab.dataset.tab));
});

// Se acessar com ?tipo=gg na URL, abre direto na Guerra de Guildas
const params = new URLSearchParams(window.location.search);
if (params.get('tipo') === 'gg') {
  ativarAba('gg');
}

// === CONFIGURAÇÃO DO SUPABASE ===
const SUPABASE_URL = 'https://squqhtfddbjcioelbxil.supabase.co';
const SUPABASE_KEY = 'sb_publishable_EXmpeGNaRXg2pSHBWaZBYg_E_wQmZ4m';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// lê ?guilda=XX na URL (se não houver, usa '33' como padrão)
const guildaAtual = params.get('guilda') || '33';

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

// === ENVIO 1: FORMULÁRIO GERAL ===
if (formGeral) {
  formGeral.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('#btn-enviar');
    const status = $('#form-status');
    const fd = new FormData(formGeral);
    const dados = Object.fromEntries(fd.entries());
    const plataformas = fd.getAll('plataforma');

    if (!plataformas.length) {
      aviso('Selecione pelo menos uma plataforma (Mobile ou Emulador).');
      return;
    }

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
      tipo_inscricao: 'Geral',
      nome: dados.nome.trim(),
      idade: Number(dados.idade),
      nick: dados.nick.trim(),
      uid: dados.uid.trim(),
      level: Number(dados.level),
      patente: dados.patente.trim(),
      honras: Number(dados.honras),
      whatsapp: '+55' + telLimpo,
      plataforma: plataformas.join(' / '),
      foco: dados.foco,
      ja_foi_rx: dados.jaFoiRx,
      coloca_tag: dados.colocaTag
    }]);

    if (error) {
      console.error(error);
      aviso('Erro ao enviar inscrição. Tente novamente.');
    } else {
      formGeral.reset();
      status.textContent = 'Inscrição enviada com sucesso! Envie convite no ID 2066933007 e aguarde a liderança.';
      aviso('Inscrição salva com sucesso!');
    }

    btn.disabled = false;
    btn.textContent = 'Enviar inscrição geral';
  });
}

// === ENVIO 2: FORMULÁRIO GUERRA DE GUILDAS ===
if (formGG) {
  formGG.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('#btn-enviar-gg');
    const status = $('#form-status-gg');
    const fd = new FormData(formGG);
    const dados = Object.fromEntries(fd.entries());
    const plataformas = fd.getAll('plataforma');

    if (!plataformas.length) {
      aviso('Selecione pelo menos uma plataforma (Mobile ou Emulador).');
      return;
    }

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
      tipo_inscricao: 'Guerra de Guildas',
      nome: dados.nome.trim(),
      idade: Number(dados.idade),
      nick: dados.nick.trim(),
      uid: dados.uid.trim(),
      level: Number(dados.level),
      honras: Number(dados.honras),
      whatsapp: '+55' + telLimpo,
      plataforma: plataformas.join(' / '),
      funcao_gg: dados.funcao_gg,
      pontos_gg: dados.pontos_gg.trim(),
      disp_sexta: dados.disp_sexta,
      disp_sabado: dados.disp_sabado,
      foco: 'Guerra de Guildas',
      coloca_tag: 'Prazo 15 dias'
    }]);

    if (error) {
      console.error(error);
      aviso('Erro ao enviar ficha de Guerra de Guildas. Confirme se rodou o SQL.');
    } else {
      formGG.reset();
      status.textContent = 'Ficha de Guerra de Guildas enviada! Mande convite no ID 2066933007 e aguarde a liderança.';
      aviso('Ficha GG enviada com sucesso!');
    }

    btn.disabled = false;
    btn.textContent = 'Enviar ficha Guerra de Guildas';
  });
}
