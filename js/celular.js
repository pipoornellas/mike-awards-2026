import { ROTEIRO, PESSOAS, FIGURINHAS, COM_RESPOSTA, nomeDe, foto, normaliza } from './roteiro.js';
import { lerEstado, ouvirEstado, lerVotos, ouvirVotos, votar, sala, esc } from './comum.js';

const app = document.getElementById('app');
const guarda = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let eu = guarda.get('mike-eu');
let estado = null;
let meus = {};            // passo -> meu voto
let outros = [];          // votos do passo atual (para sugestões)
let presentes = [];
let canal = null;
let ultimaFig = 0;
// macaco, lobo e barriguinha mole se revezam a cada tela
const BICHOS = ['<img src="assets/ui/chimpanze.webp" alt="" style="width:240px;height:auto">', '<img src="assets/ui/lobo.webp" alt="" style="height:220px;width:auto">', '<img src="assets/ui/barriguinha.webp" alt="" style="height:220px;width:auto">'];
const bicho = (p) => BICHOS[ROTEIRO.indexOf(p) % 3];
let acesaMostrada = '';

const passo = () => ROTEIRO[estado?.passo ?? 0] || ROTEIRO[0];
const revelado = () => estado?.fase === 'revelado';
const tempoAcabou = (p) => p.tempo && Date.now() - new Date(estado.aberto_em).getTime() > p.tempo * 1000;
const travado = (p) => revelado() || tempoAcabou(p);
const topo = (t) => `<div class="topo"><span>${esc(t || 'mike awards 2026')}</span>${eu ? `<button type="button" class="trocar" data-trocar>${esc(nomeDe(eu))} · trocar</button>` : '<span></span>'}</div>`;
const bandeja = () => `<div class="bandeja"><span style="font-size:13px;letter-spacing:.08em">reage no telão</span><div>${FIGURINHAS.map((f) => `<button type="button" data-fig="${f}" aria-label="reagir com figurinha"><img src="assets/fig/${f}" alt=""></button>`).join('')}</div></div>`;
const espera = (t, sub, img) => `<div class="corpo centro">${img ? img : '<img src="assets/ui/mike-pixel-lima.svg" alt="" style="width:120px;height:120px">'}<p class="px" style="font-size:48px;line-height:1;margin:0">${esc(t)}</p><p class="dica" style="font-size:18px;margin:0">${esc(sub || '')}</p></div>${bandeja()}`;

// ---------- escolher o nome
function telaNome() {
  app.innerHTML = `${topo('mike awards 2026')}<div class="corpo"><span style="font-size:16px">quem é você?</span><span style="font-size:13px">toque no seu nome</span>
    <div class="nomes">${PESSOAS.map((p) => `<button type="button" class="nome" data-eu="${p.id}" ${presentes.includes(p.id) ? 'data-ja="1" style="opacity:.35"' : ''}>${esc(p.nome)}</button>`).join('')}</div>
    <span class="dica" style="text-align:right">apagado = já entrou</span></div>`;
}

// ---------- telas por tipo
function telaPasso() {
  const p = passo();
  const etapa = p.faixa || p.bloco || (p.tipo === 'premio' || p.tipo === 'chuva' ? 'prêmios' : '');
  let corpo = '';
  if ((p.tipo === 'premio' && revelado() || p.tipo === 'vencedor') && estado.extra?.sala && acesaMostrada !== p.id) {
    acesaMostrada = p.id;
    const venceu = estado.extra.vencedor && estado.extra.vencedor === eu;
    const el = document.createElement('div'); el.className = 'acesa' + (venceu ? ' venceu' : '');
    el.innerHTML = `${bicho(p)}<img src="assets/ui/icone-coroa.svg" alt="" style="width:72px;height:72px"><p class="px" style="font-size:64px;line-height:.95;margin:0">${venceu ? 'é você!' : 'levanta o celular!'}</p><p style="font-size:18px;margin:0">${esc(p.categoria)}</p>`;
    document.body.appendChild(el); setTimeout(() => el.remove(), 4000);
  }
  if (revelado() && COM_RESPOSTA.includes(p.tipo) && meus[p.id] != null) {
    const ok = String(meus[p.id]) === String(p.correta);
    corpo = espera(ok ? 'acertou!' : 'errou', 'olha pro telão', ok ? bicho(p) : '');
  } else if (revelado() || travado(p) && !['premio', 'chute'].includes(p.tipo)) {
    corpo = espera('olha pro telão', travado(p) && !revelado() ? 'tempo!' : '');
  } else switch (p.tipo) {
    case 'opcoes': corpo = `<div class="corpo"><p class="t36">${esc(p.pergunta)}</p>${p.opcoes.map((o, i) => `<button type="button" class="btn ${String(meus[p.id]) === String(i) ? 'sel' : ''}" data-voto="${i}">${esc(o)}</button>`).join('')}<span class="dica" style="margin-top:12px">toque para votar. dá pra trocar até o tempo acabar.</span></div>`; break;
    case 'quemfez':
      if (p.autor === eu) { corpo = `<div class="corpo" style="justify-content:center"><p class="px" style="font-size:72px;line-height:.95;margin:0">essa é sua</p><p class="dica" style="font-size:18px;margin:0">fica quietinha e vê se o time te reconhece.</p></div>${bandeja()}`; break; }
      corpo = `<div class="corpo"><p class="t36">quem que fez?</p>${rostos(p, PESSOAS.map((x) => x.id), 'rostos')}</div>`; break;
    case 'fato': {
      corpo = `<div class="corpo"><span style="font-size:14px">${p.n}/${p.total}</span><p class="t36" style="font-size:${p.fato.length > 40 ? 28 : 36}px">${esc(p.fato)}</p>${rostos(p, p.ordem || PESSOAS.map((x) => x.id), 'rostos cinco')}</div>`; break; }
    case 'premio':
      if (p.modo === 'pessoa') { corpo = `<div class="corpo"><p class="t36">${esc(p.categoria)}</p>${rostos(p, PESSOAS.map((x) => x.id), 'rostos')}</div>`; break; }
      corpo = `<div class="corpo"><p class="t36">${esc(p.categoria)}</p><label for="resp" style="font-size:14px">sua resposta</label>
        <input id="resp" type="text" maxlength="60" autocomplete="off" value="${esc(meus[p.id] || '')}">
        ${sugestoes().length ? `<span style="font-size:14px">já mandaram</span><div class="chips">${sugestoes().map((s) => `<button type="button" class="chip" data-sug="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : ''}
        <button type="button" class="btn px" data-mandar style="margin-top:12px">${meus[p.id] ? 'trocar' : 'mandar'}</button></div>`; break;
    case 'chute': {
      const v = meus[p.id] ?? Math.round((p.min + p.max) / 2 / p.passo) * p.passo;
      corpo = `<div class="corpo"><p class="t36">${esc(p.pergunta)}</p><p class="px" data-val data-suf="${esc(p.sufixo || '')}" style="font-size:80px;line-height:1;margin:0;color:#fff">${(+v).toLocaleString('pt-BR')}${esc(p.sufixo || '')}</p>
        <label for="chute" class="dica">arrasta para chutar</label><input id="chute" type="range" min="${p.min}" max="${p.max}" step="${p.passo}" value="${v}">
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#fff"><span>${p.min.toLocaleString('pt-BR')}${esc(p.sufixo || '')}</span><span>${p.max.toLocaleString('pt-BR')}${esc(p.sufixo || '')}</span></div>
        <button type="button" class="btn px" data-cravar style="margin-top:12px">${meus[p.id] != null ? 'trocar o chute' : 'cravar'}</button></div>`; break; }
    case 'erro': corpo = `<div class="corpo"><span style="font-size:14px">${p.n}/${p.total} · saiu assim num card?</span><p class="px" style="font-size:${p.palavra.length > 9 ? 44 : 64}px;line-height:1;margin:0;word-break:break-all">${esc(p.palavra)}</p>
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:12px">${['real', 'inventado'].map((t) => `<button type="button" class="btn px ${meus[p.id] === t ? 'sel' : ''}" data-voto="${t}" style="min-height:120px;font-size:48px">${t}</button>`).join('')}</div></div>`; break;
    case 'entrada': corpo = espera('você entrou!', 'olha pro telão'); break;
    default: corpo = espera('olha pro telão', '');
  }
  app.innerHTML = topo(etapa) + corpo;
}
function rostos(p, ids, cls, desativa = []) {
  return `<div class="${cls}">${ids.map((id) => `<button type="button" class="rosto ${String(meus[p.id]) === id ? 'sel' : ''}" data-voto="${id}" ${desativa.includes(id) ? 'disabled' : ''}><img src="${foto(id)}" alt=""><span>${esc(nomeDe(id))}</span></button>`).join('')}</div>`;
}
function sugestoes() {
  const g = {}; outros.filter((v) => v.pessoa !== eu).forEach((v) => { const k = normaliza(v.valor); if (k && !g[k]) g[k] = v.valor; });
  return Object.values(g).slice(0, 8);
}

// ---------- ações
app.addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.eu) {
    if (b.dataset.ja && !confirm(`${nomeDe(b.dataset.eu)} já entrou em outro celular. é você mesmo?`)) return;
    eu = b.dataset.eu; guarda.set('mike-eu', eu); entrarNaSala(); await carregarMeus(); telaPasso(); return;
  }
  if (b.dataset.trocar != null) {
    if (!confirm(`sair de ${nomeDe(eu)} e escolher outro nome?`)) return;
    try { localStorage.removeItem('mike-eu'); } catch {}
    location.reload(); return;
  }
  if (b.dataset.fig) {
    if (Date.now() - ultimaFig < 3000) return; ultimaFig = Date.now();
    canal?.send({ type: 'broadcast', event: 'figurinha', payload: { fig: b.dataset.fig, de: eu } }); return;
  }
  const p = passo(); if (travado(p) && !['premio', 'chute'].includes(p.tipo)) return;
  if (b.dataset.voto != null) { meus[p.id] = b.dataset.voto; telaPasso(); await votar(p.id, eu, b.dataset.voto); }
  if (b.dataset.sug) { const i = document.getElementById('resp'); if (i) i.value = b.dataset.sug; }
  if (b.dataset.mandar != null) { const v = document.getElementById('resp')?.value.trim(); if (!v) return; meus[p.id] = v; await votar(p.id, eu, v); telaPasso(); }
  if (b.dataset.cravar != null) { const v = document.getElementById('chute')?.value; meus[p.id] = v; await votar(p.id, eu, v); telaPasso(); }
});
app.addEventListener('input', (e) => {
  if (e.target.id === 'chute') { const el = app.querySelector('[data-val]'); if (el) el.textContent = (+e.target.value).toLocaleString('pt-BR') + (el.dataset.suf || ''); }
});

async function carregarMeus() {
  if (!eu) return; const { sb } = await import('./comum.js');
  const { data } = await sb.from('votos').select('passo,valor').eq('pessoa', eu);
  meus = {}; (data || []).forEach((v) => (meus[v.passo] = v.valor));
}
function entrarNaSala() {
  if (canal) canal.unsubscribe();
  canal = sala(eu, { onPresenca: (n) => { presentes = n; if (!eu) telaNome(); } });
}

// ---------- início
(async () => {
  estado = await lerEstado();
  if (!eu) { canal = sala(null, { onPresenca: (n) => { presentes = n; if (!eu) telaNome(); } }); telaNome(); }
  else { entrarNaSala(); await carregarMeus(); telaPasso(); }
  ouvirEstado(async (novo) => {
    const mudouPasso = novo.passo !== estado?.passo; estado = novo;
    if (mudouPasso) { outros = []; if (passo().tipo === 'premio') outros = await lerVotos(passo().id); }
    if (eu) telaPasso();
  });
  ouvirVotos(async (ev) => {
    const p = passo(); if (!eu || p.tipo !== 'premio' || p.modo !== 'texto') return;
    if ((ev.new?.passo || ev.old?.passo) !== p.id) return;
    outros = await lerVotos(p.id);
    if (document.activeElement?.id !== 'resp') telaPasso();
  });
  setInterval(() => { const p = passo(); if (eu && p.tempo && !revelado() && tempoAcabou(p) && !app.dataset.tempo) { app.dataset.tempo = p.id; telaPasso(); } if (app.dataset.tempo && app.dataset.tempo !== p.id) delete app.dataset.tempo; }, 500);
})();
