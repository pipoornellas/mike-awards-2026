import { ROTEIRO, PESSOAS, CHUVA, FIGURINHAS, VOTAVEIS, COM_RESPOSTA, FORA_DO_RANKING, nomeDe, foto, normaliza } from './roteiro.js';
import { lerEstado, mudarEstado, ouvirEstado, lerVotos, ouvirVotos, zerarVotos, sala, contar, esc } from './comum.js';
import { SITE_URL } from './config.js';
import { icone } from './icones.js';
import QRCode from 'https://cdn.jsdelivr.net/npm/qrcode@1.5.3/+esm';

const tela = document.getElementById('tela');
// modo apresentador (telao.html?apresentador): segue o telão, sem som, com os próximos slides discretos no rodapé
const APRESENTADOR = new URLSearchParams(location.search).has('apresentador');
let ultimaEscrita = 0; // hora em que esta janela mudou o estado (ignora o eco do próprio comando)
const figs = document.getElementById('figs');
let estado = { passo: 0, fase: 'aberto', aberto_em: new Date().toISOString(), extra: {} };
let votos = [];          // votos do passo atual
let presentes = [];      // nomes conectados
let loopTimer = null;
let autoRevelado = -1;   // revela sozinho quando o tempo da pergunta acaba

// ---------- escala do palco 1920×1080
function escala() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  const p = document.getElementById('palco');
  p.style.transformOrigin = 'center';
  p.style.transform = `translate(-50%, -50%) scale(${s})`;
}
addEventListener('resize', escala); escala();

// ---------- peças
const br = (t) => esc(t).replace(/\n/g, '<br>');
const PX = (t, s, extra = '') => `<span class="px" style="font-size:${s}px;line-height:1;${extra}">${t}</span>`;
const faixa = (t) => `<div class="faixa"><div class="trilho">${Array(12).fill(`<span>${esc(t)}</span>`).join('')}</div></div>`;
const CONTA = (n, s, extra = '') => `<span class="px" data-conta="${n}" style="font-size:${s}px;line-height:1;${extra}">0</span>`;
const narrador = (t, baixo) => t ? `<div class="narr${baixo ? ' baixo' : ''}${t.includes('\n') ? ' miudo' : ''}"><img src="assets/ui/mike-3d.png" alt=""><div class="balao">${br(t)}</div><div class="rabo"></div><div class="rabo"></div></div>` : '';
const passo = () => ROTEIRO[estado.passo] || ROTEIRO[0];
const revelado = () => estado.fase === 'revelado';
const votantes = (p) => PESSOAS.length - (p.tipo === 'quemfez' ? 1 : 0);
const contador = (p) => `<span data-n>${votos.length}</span> de ${votantes(p)} votaram`;
const pct = (n, t) => (t ? Math.round((n / t) * 100) : 0);
const acertos = (p, vs = votos) => vs.filter((v) => v.valor === String(p.correta)).length;

// ---------- telas
const R = {};
R.capa = () => `${faixa('mike awards 2026 feat. amigo secreto y tanka')}
  <img class="abs" src="assets/ui/mike-silhueta-lilas.svg" alt="" class="balanca" style="left:40px;top:160px;width:720px;height:920px;object-fit:contain;opacity:.6">
  <img class="abs" src="assets/ui/logo-lima.svg" alt="mike awards" class="flutua" style="left:560px;top:240px;width:1200px;height:520px;object-fit:contain">
  <img class="abs" src="assets/ui/estrelas-contorno-lima.svg" alt="" class="pisca" style="left:760px;top:800px;width:800px;height:48px">
  <span class="abs" style="left:0;bottom:64px;width:1920px;text-align:center;font-size:24px;color:#fff;letter-spacing:.08em">by criação da toy</span>`;

R.entrada = () => `${faixa('mike awards 2026')}
  <div class="abs" style="left:120px;top:140px;width:760px;display:flex;flex-direction:column;gap:32px">
    <h1 class="px" style="margin:0;font-size:120px;line-height:.95">pega o celular</h1>
    <p style="margin:0;font-size:36px">aponta a câmera e escolhe o seu nominho ai</p>
    <img id="qr" alt="qr code" style="width:440px;height:440px;background:#fff">
  </div>
  <div class="abs" style="left:1100px;top:140px;width:700px;display:flex;flex-direction:column;gap:14px">
    ${PX(`<span data-presentes>${presentes.length}</span>/${PESSOAS.length}`, 72)}
    <span style="font-size:28px;margin-bottom:12px">entraram</span>
    <div data-lista style="display:flex;flex-direction:column;gap:14px">${listaPresenca()}</div>
  </div>
  <img class="abs" src="assets/ui/mike-3d.png" alt="" style="right:150px;top:680px;height:360px;width:auto;transform:scaleX(-1)">
  <span class="abs px pop" style="right:110px;top:590px;background:var(--tinta);color:#fff;font-size:32px;line-height:1;padding:16px 24px;animation-delay:.6s">vai começaaaaaarrrrrr</span>`;
const listaPresenca = () => PESSOAS.map((p) => { const on = presentes.includes(p.id);
  return `<div style="display:flex;align-items:center;gap:20px;font-size:40px;line-height:1;color:${on ? 'var(--tinta)' : '#fff'}"><span style="width:24px;height:24px;border:3px solid ${on ? 'var(--tinta)' : '#fff'};background:${on ? 'var(--lima)' : 'transparent'}"></span>${esc(p.nome)}</div>`; }).join('');

const encerramento = (p) => `${faixa(p.faixa)}
  <span class="abs pxo" style="left:110px;top:120px;font-size:230px;line-height:1;color:var(--lima)">encerramento</span>
  <img class="abs pop" src="${p.img}" alt="" style="right:120px;top:400px;width:1000px;height:auto;animation-delay:.3s">
  <span class="abs px" style="left:120px;top:460px;width:620px;font-size:64px;line-height:1.05">${br(p.titulo)}</span>`;
R.titulo = (p) => p.encerramento ? encerramento(p) : `${faixa(p.faixa)}
  ${p.num ? `<span class="abs pxo" aria-hidden="true" style="right:120px;top:200px;font-size:520px;line-height:.85;color:#fff;opacity:.55;white-space:nowrap">0${p.num}</span>` : ''}
  <div class="abs" style="left:120px;top:0;height:1080px;width:1680px;display:flex;flex-direction:column;justify-content:center;gap:32px">
    ${p.antes ? `<span class="pxo" style="font-size:120px;line-height:.95;color:var(--lima)">${esc(p.antes)}</span>` : ''}
    <h1 class="px" style="margin:0;font-size:200px;line-height:.9;max-width:${p.num ? 1150 : 1500}px">${br(p.titulo)}</h1>
    ${p.destaque ? `<span class="pxo" style="font-size:120px;line-height:.95;color:var(--lima)">${esc(p.destaque)}</span>` : ''}
    <span style="font-size:40px;color:#fff">${esc(p.sub || '')}</span>
  </div>${p.img ? `<img class="abs pop" src="${p.img}" alt="" style="${p.num ? 'right:120px;bottom:110px;height:300px' : 'right:120px;top:70px;height:280px'};width:auto;max-width:480px;object-fit:contain;z-index:2;animation-delay:.5s">` : ''}${p.legendaImg ? `<span class="abs pxo" style="right:120px;top:370px;font-size:96px;line-height:1;color:var(--lima)">${esc(p.legendaImg)}</span>` : ''}${p.logo ? `<img class="abs pop" src="${p.logo}" alt="" style="right:120px;top:110px;width:560px;height:auto;animation-delay:.4s">
  <img class="abs" src="assets/ui/barriguinha.webp" alt="" style="left:1500px;top:660px;height:300px;width:auto">` : ''}`;

R.opcoes = (p) => {
  const c = contar(votos), total = votos.length, max = Math.max(1, ...Object.values(c));
  if (!revelado()) return `${faixa(p.faixa)}
    <div class="abs" style="left:120px;top:110px;width:1400px">
      <h1 class="px" style="margin:0;font-size:112px;line-height:.95">${br(p.pergunta)}</h1>
      ${p.sub ? `<span class="pxo" style="font-size:72px;color:#fff">${esc(p.sub)}</span>` : ''}
    </div>
    <span class="abs px" data-timer style="right:120px;top:110px;font-size:160px;line-height:1">${p.tempo || ''}</span>
    <div class="abs grade" style="left:120px;top:${p.opcoes.length > 3 ? 560 : 480}px;width:1680px;grid-template-columns:repeat(${p.opcoes.length > 3 ? 2 : 1},minmax(0,1fr))">
      ${p.opcoes.map((o, i) => `<div class="opcao caixa"><span class="n">${i + 1}</span><span>${esc(o)}</span></div>`).join('')}
    </div>
    <div class="rodape"><span>vota vota vota</span><span>${contador(p)}</span></div>`;
  return `${faixa(p.faixa)}
    <h1 class="abs px" style="left:120px;top:110px;margin:0;font-size:120px;line-height:1">a sala acertou ${pct(acertos(p), total)}%</h1>
    <div class="abs" style="left:120px;top:320px;width:1680px;display:flex;flex-direction:column;gap:20px">
      ${p.opcoes.map((o, i) => { const n = c[String(i)] || 0; const ok = i === p.correta;
        return `<div style="display:flex;align-items:center;gap:24px"><span style="width:560px;font-size:40px;${ok ? 'font-weight:500' : ''}">${esc(o)}</span><div class="barra cresce ${ok ? 'certa' : ''}" style="width:${Math.max(8, (n / max) * 900)}px"></div>${PX(n, 56)}</div>`; }).join('')}
    </div>
    ${narrador(p.narrador)}`;
};

R['lacre-feed'] = () => `<img class="abs" src="assets/toy/toy-fundo.jpg" alt="" style="inset:0;width:100%;height:100%;object-fit:cover">
  ${faixa('qual foi o maior lacre de 2026?')}
  <div class="abs grade" style="left:120px;top:108px;width:716px;gap:10px;grid-template-columns:repeat(3,minmax(0,1fr))">
    ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<img src="assets/toy/toy-${i}.jpg" alt="" style="width:232px;height:290px;object-fit:cover">`).join('')}
  </div>
  <div class="abs" style="left:960px;top:108px;width:840px;display:flex;flex-direction:column;gap:40px;color:#fff">
    <div><p style="margin:0 0 8px;font-size:28px;color:var(--nevoa)">resposta certa</p><h1 class="pxo" style="margin:0;font-size:96px;line-height:.95">nova id da toy!</h1></div>
    <div style="display:flex;gap:24px">${['isa', 'brunao'].map((id) => `<div><img src="${foto(id)}" alt="" style="width:360px;height:360px;object-fit:cover"><span style="font-size:32px;display:block;margin-top:12px">${nomeDe(id)}</span></div>`).join('')}</div>
    <p class="px" style="margin:0;font-size:132px;line-height:.9;color:var(--lima)">duplinha na voz!</p>
  </div>`;

// id em vídeo (mudo, em loop, como um gif) ou imagem
const midia = (p, estilo) => p.video
  ? `<video class="abs" src="${p.video}" poster="${p.img}" autoplay muted loop playsinline style="${estilo}"></video>`
  : `<img class="abs" src="${p.img}" alt="" style="${estilo}">`;
R.quemfez = (p) => {
  const total = votos.length, ok = acertos(p);
  if (revelado()) return `${faixa('quem que fez?')}
    ${p.formato === 'poster' ? `<img class="abs" src="${p.img}" alt="" style="left:120px;top:150px;height:880px;width:auto">` : midia(p, `left:120px;top:225px;width:1120px;height:630px;${p.formato === 'telao' ? 'object-fit:contain' : 'object-fit:cover;background:var(--tinta)'}`)}
    <div class="abs" style="left:1320px;top:150px;width:480px;display:flex;flex-direction:column;gap:20px">
      <img class="pop" src="${foto(p.autor)}" alt="" style="width:480px;height:480px;object-fit:cover;animation-delay:.3s">
      <span class="px" style="font-size:120px;line-height:.95;color:var(--lima)">foi ${p.autor === 'felipe' || p.autor === 'brunao' || p.autor === 'jp' || p.autor === 'rafa' || p.autor === 'pedro' ? 'o' : 'a'} ${esc(nomeDe(p.autor))}!</span>
      <span style="font-size:32px;color:#fff">${ok} de ${total} acertaram</span>
    </div>${narrador(p.narrador)}`;
  const selo = `<div class="abs caixa" style="right:40px;bottom:40px;padding:16px 28px;display:flex;gap:20px;align-items:center;font-size:28px">${PX('vota no celular', 40)}<span>${contador(p)}</span></div>`;
  if (p.formato === 'cheia') return `<img class="abs" src="${p.img}" alt="" style="inset:0;width:100%;height:100%;object-fit:cover">${faixa('quem que fez?')}${selo}`;
  if (p.formato === 'telao') return `${faixa('quem que fez?')}
    ${midia(p, 'left:0;top:210px;width:1920px;height:659px;object-fit:cover')}
    <div class="abs" style="left:120px;top:869px;width:1680px;height:211px;display:flex;align-items:center;justify-content:space-between"><span class="pxo" style="font-size:72px;color:var(--lima)">vota no celular</span><span style="font-size:28px;color:#fff">${contador(p)}</span></div>`;
  return `${faixa('quem que fez?')}
    <img class="abs" src="assets/ui/mike-silhueta-lilas.svg" alt="" style="left:-120px;top:220px;width:760px;height:960px;opacity:.55">
    <img class="abs" src="assets/ui/mike-silhueta-lilas.svg" alt="" style="right:-160px;top:120px;width:760px;height:960px;opacity:.55;transform:scaleX(-1)">
    <img class="abs" src="assets/ui/estrelas-contorno-lima.svg" alt="" style="left:120px;top:96px;width:1680px;height:60px">
    <img class="abs" src="${p.img}" alt="" style="left:604px;top:176px;width:712px;height:882px;object-fit:cover">
    <div class="abs" style="right:120px;bottom:80px;width:400px;text-align:right"><span class="pxo" style="font-size:72px;line-height:1;color:var(--lima)">vota no celular</span><span style="display:block;font-size:28px;color:#fff;margin-top:8px">${contador(p)}</span></div>`;
};

R.loop = (p) => `<img class="abs" data-loop src="${p.imgs[0]}" alt="" style="inset:0;width:100%;height:100%;object-fit:cover">${faixa(p.faixa)}
  <div class="abs caixa px" data-loop-n style="left:40px;bottom:40px;padding:12px 24px;font-size:56px;line-height:1">1/${p.imgs.length}</div>`;

R.fato = (p) => {
  const ok = acertos(p), total = votos.length;
  return `${faixa('os de verdade eu sei quem são')}
    <div class="abs" style="left:120px;top:120px;width:560px;display:flex;flex-direction:column;gap:24px">
      ${PX(`${p.n}/${p.total}`, 56)}
      <h1 class="px" style="margin:0;font-size:${p.fato.length > 40 ? 80 : 104}px;line-height:.95">${esc(p.fato)}</h1>
      <span style="font-size:32px">${revelado() ? `${pct(ok, total)}% sabiam` : contador(p)}</span>
    </div>
    <div class="abs grade" style="left:820px;top:140px;width:1046px;grid-template-columns:repeat(5,minmax(0,1fr))">
      ${(p.ordem || PESSOAS.map((x) => x.id)).map((id) => `<div class="rosto ${revelado() && id === p.correta ? (desdeRevelar() > 600 ? 'certo' : 'certo pop') : ''} ${revelado() && id !== p.correta ? 'apaga' : ''}"><img src="${foto(id)}" alt=""><span>${esc(nomeDe(id))}</span></div>`).join('')}
    </div>
    ${revelado() ? linhaFato(p) : ''}
    <span class="abs" style="left:120px;bottom:64px;font-size:28px;color:#fff">vamo ve se tu sabe msm</span>`;
};
// trilha de quadradinhos que acendem um a um, do fato até o rosto certo, e o ícone da resposta
// hora da revelação desta tela: animações calculadas a partir dela não recomeçam quando a tela é redesenhada
let revelouEm = { passo: -1, t: 0 };
const desdeRevelar = () => (revelouEm.passo === estado.passo ? Date.now() - revelouEm.t : 0);
function linhaFato(p) {
  const i = (p.ordem || PESSOAS.map((x) => x.id)).indexOf(p.correta), col = i % 5, lin = Math.floor(i / 5);
  const dt = desdeRevelar();
  const esq = 820 + col * 214, cx = esq + 95, topo = 140 + lin * 251, meio = topo - 12;
  const pts = [[690, 420], [760, 420], [760, meio], [cx, meio], [cx, topo - 8]];
  let q = '', k = 0;
  for (let s = 0; s < pts.length - 1; s++) {
    const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / 24));
    for (let j = s ? 1 : 0; j <= n; j++) { const x = x0 + ((x1 - x0) * j) / n, y = y0 + ((y1 - y0) * j) / n;
      q += `<rect x="${Math.round(x - 6)}" y="${Math.round(y - 6)}" width="12" height="12" fill="${k % 2 ? '#ffffff' : '#d6fd3a'}" style="animation-delay:${300 + k++ * 30 - dt}ms"/>`; }
  }
  const ix = Math.min(esq + 110, 1920 - 130), atraso = 300 + k * 30;
  return `<svg class="abs trilha" width="1920" height="1080" style="left:0;top:0;pointer-events:none;z-index:4" shape-rendering="crispEdges" aria-hidden="true">
    <rect x="672" y="402" width="36" height="36" fill="#d6fd3a"/>${q}</svg>
    <div class="abs ${dt > atraso + 600 ? '' : 'pop'}" style="left:${ix}px;top:${topo - 40}px;z-index:5;animation-delay:${atraso - dt}ms">${icone(p.correta, 112)}</div>`;
}

function topTexto() {
  const g = {}; votos.forEach((v) => { const k = normaliza(v.valor); if (!k) return; g[k] = g[k] || { t: v.valor, n: 0 }; g[k].n++; });
  return Object.values(g).sort((a, b) => b.n - a.n).slice(0, 3);
}
function topPessoa() {
  const c = contar(votos); return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, n]) => ({ id, n }));
}
const adri = (fala) => `<div class="abs pop" style="right:60px;bottom:140px;display:flex;align-items:flex-end;gap:20px;animation-delay:.8s;z-index:8">
  <span class="px" style="background:var(--tinta);color:#fff;font-size:40px;line-height:1;padding:18px 26px;margin-bottom:150px">${esc(fala)}</span>
  <img src="${foto('adri')}" alt="adri" style="width:260px;height:260px;object-fit:cover;border:6px solid var(--tinta)"></div>`;
R.premio = (p) => {
  const cab = `${faixa('prêmios')}`;
  if (!revelado()) return `${cab}
    <div class="abs" style="left:120px;top:110px;display:flex;align-items:center;gap:32px">
      <img src="assets/ui/icone-trofeu.svg" alt="" style="width:96px;height:96px">
      <h1 class="px" style="margin:0;font-size:${p.categoria.length > 24 ? 80 : 120}px;line-height:1;max-width:1500px">${esc(p.categoria)}</h1>
    </div>
    ${p.modo === 'pessoa' ? `<div class="abs grade" style="left:120px;top:330px;width:1680px;gap:16px;grid-template-columns:repeat(10,minmax(0,1fr))">${PESSOAS.map((x) => `<div class="rosto"><img src="${foto(x.id)}" alt=""><span>${esc(x.nome)}</span></div>`).join('')}</div>` : `<span class="abs pxo" style="left:120px;top:360px;font-size:96px;color:#fff">escreve no celular</span>`}
    ${p.sub ? `<span class="abs pxo" style="left:120px;top:600px;font-size:72px;color:#fff">${esc(p.sub)}</span>` : ''}
    <div class="rodape"><span></span><span>${contador(p)}</span></div>${p.adri ? narrador(p.narrador, true) + adri(p.adri) : ''}`;
  const top = p.modo === 'pessoa' ? topPessoa().map((t) => ({ img: foto(t.id), nome: nomeDe(t.id), n: t.n })) : topTexto().map((t) => ({ nome: t.t, n: t.n }));
  if (p.video) {
    const lugar = [['left:120px;top:300px', 1], ['right:120px;top:300px', 0], ['right:120px;top:620px', 0]];
    return `${cab}
    <img class="abs chove" src="assets/ui/confete-pixel.svg" alt="" style="left:0;top:44px;width:1920px;height:300px;object-fit:cover">
    <h1 class="abs px" style="left:0;top:90px;width:1920px;text-align:center;margin:0;font-size:80px;line-height:1">${esc(p.categoria)}</h1>
    <video class="abs" src="${p.video}" autoplay loop playsinline style="left:722px;top:210px;width:476px;height:846px;object-fit:cover;border:10px solid var(--tinta);box-shadow:16px 16px 0 var(--lima);box-sizing:border-box"></video>
    ${p.legenda ? '<div class="abs px" data-legenda style="left:732px;top:700px;width:456px;min-height:200px;display:flex;align-items:flex-end;justify-content:center;text-align:center;font-size:52px;line-height:1;color:#fff;text-shadow:3px 3px 0 var(--tinta),-3px -3px 0 var(--tinta),3px -3px 0 var(--tinta),-3px 3px 0 var(--tinta);z-index:3"></div>' : ''}
    ${top.map((t, i) => `<div class="abs ${i ? 'caixa entra' : 'pop'}" style="${lugar[i][0]};width:520px;padding:28px;display:flex;flex-direction:column;gap:12px;${i ? '' : 'background:var(--lima)'}">
      ${i ? '' : '<img src="assets/ui/icone-coroa.svg" alt="" style="width:56px;height:56px">'}${PX(esc(t.nome), i ? 52 : 72)}<span style="font-size:28px">${t.n} ${t.n === 1 ? 'voto' : 'votos'}</span></div>`).join('') || '<span class="abs" style="left:120px;top:300px;font-size:40px">ninguém votou</span>'}`;
  }
  const ord = top.length === 3 ? [top[1], top[0], top[2]] : top;
  return `${cab}
    <img class="abs chove" src="assets/ui/confete-pixel.svg" alt="" style="left:0;top:44px;width:1920px;height:300px;object-fit:cover">
    <h1 class="abs px" style="left:0;top:100px;width:1920px;text-align:center;margin:0;font-size:${p.categoria.length > 24 ? 72 : 96}px;line-height:1">${esc(p.categoria)}</h1>
    <div class="abs" style="left:0;top:260px;width:1920px;display:flex;justify-content:center;align-items:flex-end;gap:40px">
      ${ord.map((t) => { const w = t === top[0];
        return `<div class="${w ? 'pop' : 'caixa entra'}" style="background:${w ? 'var(--lima)' : ''};padding:24px;display:flex;flex-direction:column;gap:16px;max-width:${w ? 520 : 420}px;${w ? 'transform:translateY(-40px)' : ''}">
          ${w ? '<img src="assets/ui/icone-coroa.svg" alt="" style="width:64px;height:64px">' : '<div style="height:64px"></div>'}
          ${t.img ? `<img src="${t.img}" alt="" style="width:${w ? 400 : 340}px;height:${w ? 400 : 340}px;object-fit:cover">` : ''}
          ${PX(esc(t.nome), w ? (t.img ? 80 : 64) : (t.img ? 56 : 44))}
          <span style="font-size:28px">${t.n} ${t.n === 1 ? 'voto' : 'votos'}</span></div>`; }).join('') || '<span style="font-size:40px">ninguém votou</span>'}
    </div>${narrador(p.narrador, true)}`;
};

R.chuva = (p) => chuvaBase(p) + narrador(p.narrador, true) + (p.emoji ? emojis(p.emoji) : '');
const emojis = (e) => [[1560, 80, 150], [1720, 420, 170], [1690, 120, 120], [880, 720, 120], [620, 880, 110], [1120, 110, 100]]
  .map(([x, y, t], k) => `<span class="abs ${k % 2 ? 'flutua' : 'balanca'}" style="left:${x}px;top:${y}px;font-size:${t}px;line-height:1">${e}</span>`).join('');
const chuvaBase = (p) => {
  const votos = (n) => n ? `<span style="font-size:32px;color:#fff">${n} ${n === 1 ? 'voto' : 'votos'}</span>` : '';
  const outros = (l, w) => l ? `<div style="display:flex;flex-wrap:wrap;gap:14px 20px;max-width:${w}px;font-size:30px;line-height:1.25;color:#fff">${l.map((t) => t === '\n' ? '<i style="flex-basis:100%;height:0"></i>' : typeof t === 'object' ? `<span style="display:flex;align-items:center;gap:14px"><span style="border:2px solid rgba(255,255,255,.6);padding:8px 16px">${esc(t.texto)}</span><img src="${t.img}" alt="" style="height:90px;width:auto"></span>` : `<span style="border:2px solid rgba(255,255,255,.6);padding:8px 16px">${esc(t)}</span>`).join('')}</div>` : '';
  const topo = `${faixa('chuva de prêmios')}
    <img class="abs" src="assets/ui/confete-pixel.svg" alt="" style="left:0;top:44px;width:1920px;height:200px;object-fit:cover">
    <div class="abs" style="left:120px;top:90px;display:flex;flex-direction:column;gap:4px"><span style="font-size:28px;letter-spacing:.08em">chuva de prêmios</span>${PX(esc(p.categoria), 104, 'line-height:1')}</div>`;
  if (p.modo === 'lista') return `${topo}
    <div class="abs" style="left:120px;top:300px;width:1680px;display:grid;grid-template-columns:1fr 1fr;gap:24px">
      ${p.itens.map((t) => `<div class="caixa" style="padding:28px 32px;font-size:36px;line-height:1.25">${esc(t)}</div>`).join('')}
    </div>`;
  if (p.modo === 'pessoas') return `${topo}${p.gif ? `<img class="abs pop" src="${p.gif}" alt="" style="right:110px;top:60px;height:230px;width:auto;animation-delay:.6s">` : ''}
    <div class="abs" style="left:340px;top:280px;display:flex;gap:64px;align-items:flex-end">
      ${p.top.map(([id, n], i) => `<div style="display:flex;flex-direction:column;gap:14px">
        <img src="${foto(id)}" alt="" style="width:${i ? 380 : 480}px;height:${i ? 380 : 480}px;object-fit:cover;${i ? '' : 'outline:8px solid var(--lima)'}">
        <div style="display:flex;align-items:baseline;gap:20px">${PX(`${i + 1}º`, i ? 72 : 104, i ? '' : 'color:var(--lima)')}${PX(esc(nomeDe(id)), i ? 56 : 80)}</div>${votos(n)}</div>`).join('')}
    </div>`;
  if (p.modo === 'video' && p.vertical) return `${topo}
    <video class="abs" src="${p.video}" autoplay loop playsinline ${p.audio ? 'muted' : ''} style="left:1300px;top:120px;width:506px;height:900px;object-fit:cover"></video>${p.audio ? `<audio src="${p.audio}" autoplay loop></audio>` : ''}
    <div class="abs" style="left:120px;top:340px;width:1080px;display:flex;flex-direction:column;gap:20px">
      ${PX(br(p.vencedor), 160, 'color:var(--lima);line-height:.9')}${p.sub ? PX(esc(p.sub), 64) : ''}${votos(p.votos)}
      <div style="height:40px"></div>${outros(p.outros, 1000)}
    </div>`;
  if (p.modo === 'video') return `${topo}
    <video class="abs" src="${p.video}" autoplay loop playsinline ${p.audio ? 'muted' : ''} style="left:120px;top:${p.formato ? 300 : 330}px;width:${p.formato ? p.formato[0] : 1120}px;height:${p.formato ? p.formato[1] : 630}px;object-fit:${p.formato ? 'cover' : 'contain'};${p.formato ? '' : 'background:var(--tinta)'}"></video>
    <div class="abs" style="left:${p.perto ? 880 : 1310}px;top:330px;width:${p.perto ? 920 : 500}px;display:flex;flex-direction:column;gap:20px">
      ${PX(br(p.vencedor), 104, 'color:var(--lima);line-height:.95')}${p.sub ? `<span style="font-size:36px;line-height:1.25">${esc(p.sub)}</span>` : ''}${votos(p.votos)}
      ${p.crono ? `<div class="caixa" style="margin-top:40px;padding:24px;display:flex;flex-direction:column;gap:14px">
        <div data-crono="${new Date(p.crono.desde).getTime() + p.crono.dias * 864e5}" style="display:grid;grid-template-columns:repeat(5,auto);gap:6px 14px;align-items:baseline"></div>
        <span style="font-size:30px">${esc(p.crono.texto)}</span></div>` : ''}
    </div>${p.chimpanze ? (() => { const L = 120, T = p.formato ? 300 : 330, W = p.formato ? p.formato[0] : 1120, H = p.formato ? p.formato[1] : 630, base = T + H, x = L + W - 700;
      return `<div class="abs" style="left:${x}px;top:${base - 260}px;width:690px;height:260px;display:flex;align-items:flex-end;justify-content:flex-end;gap:6px;z-index:3;pointer-events:none">
        <img src="assets/ui/chimpanze-g.webp" alt="" style="width:270px;height:auto;margin-right:-40px"><img src="assets/ui/lobo.webp" alt="" style="height:240px;width:auto"><img src="assets/ui/barriguinha.webp" alt="" style="height:220px;width:auto"></div>`; })() : ''}${p.fala ? `<img class="abs" src="assets/ui/mike-3d.png" alt="" style="right:120px;top:640px;height:360px;width:auto;transform:scaleX(-1)">
      <div class="abs pop" style="right:360px;top:590px;z-index:6;animation-delay:.8s"><span class="px" style="display:inline-block;background:var(--tinta);color:#fff;font-size:34px;line-height:1.1;padding:14px 22px;max-width:520px">${esc(p.fala)}</span><i style="position:absolute;right:-14px;bottom:14px;width:14px;height:14px;background:var(--tinta)"></i></div>` : ''}${p.audio ? `<audio src="${p.audio}" autoplay loop></audio>` : ''}`;
  return `${topo}
    <div class="abs" style="left:120px;top:330px;width:${p.img ? 1060 : 1680}px;display:flex;flex-direction:column;gap:20px">
      ${PX(br(p.vencedor), p.vencedor.replace('\n', '').length > 20 ? (p.img ? 110 : 140) : 240, 'color:var(--lima);line-height:.9')}${votos(p.votos)}
      <div style="height:48px"></div>${outros(p.outros, p.img ? 1040 : 1500)}
    </div>${p.img ? `<img class="abs pop" src="${p.img}" alt="" style="right:120px;top:${p.outros ? 300 : 560}px;max-width:${p.outros ? 560 : 520}px;max-height:${p.outros ? 620 : 420}px;border:8px solid var(--tinta);box-shadow:12px 12px 0 var(--lima)">` : ''}`;
};

const bloco = (big, small) => `<div class="caixa" style="padding:28px;display:flex;flex-direction:column;gap:10px">${PX(big, 80)}<span style="font-size:28px;line-height:1.3">${small}</span></div>`;
R.numero = (p) => `${faixa('números legais')}
  <div class="abs" style="left:120px;top:96px;width:1680px;display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:32px">o ano em números</span>${p.total > 1 ? PX(`${p.n}/${p.total}`, 56) : ''}</div>
  <div class="abs" style="left:120px;top:220px;width:1680px;display:flex;flex-direction:column;gap:16px">
    <div style="display:flex;align-items:baseline;gap:32px">${CONTA(p.numero, 360, 'line-height:.9')}${p.sufixo ? PX(p.sufixo, 200, 'line-height:.9') : ''}</div>
    ${PX(esc(p.unidade), 96, 'color:#fff')}
    <span style="font-size:44px;line-height:1.3;max-width:1300px">${br(p.texto)}</span>
  </div>${narrador(p.narrador)}`;

R.curioso = (p) => `${faixa('números legais')}
  <div class="abs" style="left:120px;top:96px;width:1680px;display:flex;justify-content:space-between;align-items:baseline"><span></span>${PX(`${p.n}/${p.total}`, 56)}</div>
  ${PX(br(p.titulo), 120, 'position:absolute;left:120px;top:180px;width:1680px;line-height:.95')}
  ${p.blocos ? `<div class="abs grade" style="left:120px;top:400px;width:1680px;grid-template-columns:repeat(${p.blocos.length},minmax(0,1fr))">${p.blocos.map(([b, s]) => `<div class="caixa" style="padding:40px;display:flex;flex-direction:column;gap:16px">${/^\d+$/.test(b) ? CONTA(+b, 120) : PX(esc(b), 96)}<span style="font-size:32px;line-height:1.3">${esc(s)}</span></div>`).join('')}</div>` : ''}
  ${p.destaque ? `<div class="abs" style="left:120px;top:340px;display:flex;flex-direction:column;gap:12px"><div class="pop" style="background:var(--lima);padding:24px 40px;align-self:flex-start">${PX(esc(p.destaque[0]), 140)}</div>${PX(esc(p.destaque[1]), 72, 'color:#fff')}</div>` : ''}
  ${p.lista ? `<div class="abs" style="left:1200px;top:420px;width:600px;display:flex;flex-direction:column;gap:20px"><span style="font-size:28px">depois vêm</span>${p.lista.map(([t, n]) => `<div style="display:flex;justify-content:space-between;font-size:44px;border-top:3px solid var(--tinta);padding-top:12px"><span>${esc(t)}</span>${CONTA(+n, 44)}</div>`).join('')}</div>` : ''}
  ${p.texto ? `<span class="abs" style="left:120px;top:${p.blocos ? 760 : 640}px;font-size:44px;color:#fff">${br(p.texto)}</span>` : ''}
  ${narrador(p.narrador, true)}`;

// imagens e falas que entram por cima de algumas telas
function extras(p) {
  if (p.tipo === 'chute') return imgCanto(p, 'right:120px;top:80px;height:300px;width:auto');
  if (p.tipo === 'curioso') return imgCanto(p, 'left:800px;top:300px;height:300px;width:300px;object-fit:cover');
  if (p.tipo === 'top-categorias') return '<img class="abs" src="assets/ui/kermit.gif" alt="" style="right:140px;top:520px;height:420px;width:auto">';
  if (p.tipo === 'vencedor') return narrador(p.narrador, true);
  return '';
}
R.obrigado = (p) => `${faixa(p.faixa)}
  <div class="abs px obrigado" style="left:160px;top:200px;width:1600px;display:flex;flex-direction:column;gap:40px;font-size:120px;line-height:1">
    ${p.linhas.map((l, i) => `<span style="animation-delay:${400 + i * 1100}ms">${esc(l)}</span>`).join('')}</div>
  <img class="abs" src="assets/ui/barriguinha.webp" alt="" style="left:1440px;top:885px;height:125px;width:auto">
  <img class="abs" src="assets/ui/chimpanze.webp" alt="" style="left:1560px;top:880px;width:150px;height:auto">
  <img class="abs" src="assets/ui/lobo.webp" alt="" style="left:1710px;top:880px;height:130px;width:auto">`;
const imgCanto = (p, estilo) => p.img ? `<img class="abs pop" src="${p.img}" alt="" style="${estilo};animation-delay:.5s">` : '';
R.chute = (p) => {
  const reg = (v) => ((v - p.min) / (p.max - p.min)) * 1680;
  const fmt = (v) => Math.round(v).toLocaleString('pt-BR') + (v ? p.sufixo || '' : '');
  const escala = `<div class="abs" style="left:120px;top:${revelado() ? 690 : 600}px;width:1680px;display:flex;justify-content:space-between;font-size:28px;color:#fff">${[0, 1, 2, 3, 4].map((i) => `<span>${fmt(p.min + ((p.max - p.min) * i) / 4)}</span>`).join('')}</div>`;
  if (!revelado()) return `${faixa('números legais · chute')}
    <h1 class="abs px" style="left:120px;top:120px;width:1500px;margin:0;font-size:120px;line-height:.95">${br(p.pergunta)}</h1>
    <div class="abs" style="left:120px;top:560px;width:1680px;height:24px;background:#fff"></div>${escala}
    ${p.premio ? `<span class="abs pxo" style="left:120px;top:720px;font-size:80px;color:var(--lima)">${esc(p.premio)}</span>` : ''}
    <div class="rodape"><span>arrasta e crava no celular</span><span>${contador(p)}</span></div>`;
  const nums = votos.map((v) => +v.valor).filter((n) => !isNaN(n));
  const media = nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) : 0;
  return `${faixa('números legais')}
    <div class="abs" style="left:120px;top:160px;display:flex;align-items:baseline;gap:24px">${CONTA(p.real, 240, 'line-height:.9;color:var(--lima)')}${PX(esc(p.unidade), 72, 'color:#fff')}</div>
    <span class="abs" style="left:120px;top:420px;width:1680px;font-size:40px;line-height:1.3">${esc(p.texto || '')}</span>
    <div class="abs" style="left:120px;top:640px;width:1680px;height:24px;background:var(--tinta)">
      ${nums.map((n) => `<div class="abs" style="left:${reg(n) - 6}px;top:-28px;width:12px;height:80px;background:#fff"></div>`).join('')}
      <div class="abs" style="left:${reg(p.real) - 12}px;top:-48px;width:24px;height:120px;background:var(--lima)"></div>
    </div>${escala}
    <span class="abs" style="right:120px;top:790px;font-size:40px;color:#fff;text-align:right">a sala chutou, em média, ${fmt(media)}.</span>
    ${p.premio && votos.length ? (() => { const v = [...votos].sort((a, b) => Math.abs(+a.valor - p.real) - Math.abs(+b.valor - p.real))[0];
      return `<div class="abs pop" style="left:120px;top:780px;display:flex;align-items:center;gap:24px;animation-delay:.8s"><img src="${foto(v.pessoa)}" alt="" style="width:160px;height:160px;object-fit:cover"><div><span style="font-size:28px;color:#fff">${+v.valor === p.real ? 'cravou!' : 'chegou mais perto'}</span>${PX(esc(nomeDe(v.pessoa)) + ' · ' + fmt(+v.valor), 64, 'display:block;color:var(--lima)')}</div></div>`; })() : ''}
    ${narrador(p.narrador)}`;
};

R['top-categorias'] = () => {
  const cat = [['feed e stories até 6 artes', 975], ['alteração', 597], ['feed e stories até 12', 283], ['kv', 232], ['telão de baile', 152], ['ppt', 148], ['feed carrossel', 130], ['reels animado', 125], ['mockup fornecedor', 106], ['mascote', 54]];
  return `${faixa('números legais')}${PX('top categorias', 96, 'position:absolute;left:120px;top:100px')}
    <div class="abs" style="left:120px;top:260px;display:flex;flex-direction:column;gap:14px">
      ${cat.map(([n, v], i) => `<div style="display:flex;align-items:center;gap:24px;height:60px"><span style="width:440px;font-size:30px">${n}</span><div class="cresce" style="animation-delay:${i * 90}ms;width:${(v / 975) * 1000}px;height:44px;background:${i ? 'var(--tinta)' : 'var(--lima)'}"></div>${CONTA(v, 44)}</div>`).join('')}
    </div>`;
};

R.erro = (p) => {
  const c = contar(votos), total = votos.length;
  if (!revelado()) return `${faixa('escreveu errado: real ou inventado?')}
    <div class="abs" style="left:120px;top:96px;width:1680px;display:flex;justify-content:space-between;align-items:baseline">${PX(`${p.n}/${p.total}`, 72)}<span style="font-size:28px">saiu assim num card de 2026?</span></div>
    <h1 class="abs px" style="left:0;top:300px;width:1920px;margin:0;text-align:center;font-size:${p.palavra.length > 9 ? 220 : 300}px;line-height:1">${esc(p.palavra)}</h1>
    <div class="abs" style="left:0;top:700px;width:1920px;display:flex;justify-content:center;gap:32px">
      ${['real', 'inventado'].map((t) => `<div class="pxo" style="width:400px;height:120px;border:4px solid #fff;display:flex;align-items:center;justify-content:center;font-size:64px;color:#fff">${t}</div>`).join('')}</div>
    <div class="rodape"><span>vota no celular</span><span>${contador(p)}</span></div>`;
  const max = Math.max(1, c.real || 0, c.inventado || 0);
  return `${faixa('escreveu errado: real ou inventado?')}
    <div class="abs" style="left:120px;top:96px;width:1680px;display:flex;justify-content:space-between;align-items:baseline">${PX(`${p.n}/${p.total}`, 72)}<span style="font-size:28px">a sala acertou ${pct(acertos(p), total)}%</span></div>
    <div class="abs" style="left:120px;top:220px;display:flex;align-items:center;gap:48px">
      <h1 class="px" style="margin:0;font-size:${p.palavra.length > 9 ? 150 : 200}px;line-height:1">${esc(p.palavra)}</h1>
      <div class="px pop" style="background:var(--lima);padding:12px 40px;font-size:120px;line-height:1;animation-delay:.4s">${p.correta}</div></div>
    <div class="abs" style="left:120px;top:520px;display:flex;flex-direction:column;gap:24px">
      ${['real', 'inventado'].map((t) => `<div style="display:flex;align-items:center;gap:24px"><span style="width:220px;font-size:32px">${t}</span><div style="width:${Math.max(8, ((c[t] || 0) / max) * 600)}px;height:56px;background:${t === p.correta ? 'var(--tinta)' : '#fff'}"></div><span style="font-size:32px">${c[t] || 0}</span></div>`).join('')}
    </div>
    ${p.revela ? `<div class="abs" style="left:120px;top:760px;width:1680px;display:flex;flex-direction:column;gap:20px;color:#fff"><span class="pxo" style="font-size:64px;line-height:1">${esc(p.revela)}</span>
      ${p.tags ? `<div style="display:flex;gap:16px">${p.tags.map((t) => `<span style="border:3px solid #fff;padding:10px 24px;font-size:32px">${esc(t)}</span>`).join('')}</div>` : ''}</div>` : ''}`;
};

R.einstein = () => {
  const linhas = [['EINTEIN', 3], ['ENSTEIN', 1], ['EISNTEIN', 1], ['EINTEINS', 1]];
  return `${faixa('escreveu errado: o grande final')}
    <div class="abs" style="left:120px;top:96px;width:1680px"><span style="font-size:36px">E = mc² …</span><h1 class="px" style="margin:8px 0 0;font-size:88px;line-height:1">difícil mesmo é escrever o nome dele</h1></div>
    <div class="abs" style="left:120px;top:370px;width:860px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between">${PX('EINSTEIN ✓', 96)}${CONTA(62, 96)}</div>
      ${linhas.map(([w, n]) => `<div style="display:flex;justify-content:space-between;color:#fff"><span class="pxo" style="font-size:80px;line-height:1;text-decoration:line-through;text-decoration-thickness:6px">${w}</span><span class="pxo" style="font-size:80px;line-height:1">${n}×</span></div>`).join('')}
    </div>
    <div class="abs" style="left:1100px;top:380px;width:700px;display:flex;flex-direction:column;gap:20px">
      <div style="background:var(--lima);padding:40px">${PX('EINTEIN 28 PEDIDO CERTO PRODUTOS', 64, 'line-height:1.05')}</div>
      <span style="font-size:32px">o pedido tava certo. a turma, nem tanto.</span>
      <img class="pop" src="assets/ui/rq.png" alt="" style="width:700px;height:auto;margin-top:20px;border:6px solid var(--tinta);animation-delay:.6s"></div>
    <div class="abs" style="left:120px;bottom:64px;display:flex;align-items:baseline;gap:24px;color:#fff">${PX('1 em cada 11', 72)}<span style="font-size:32px">títulos da turma saiu com o nome errado</span></div>`;
};

R.card = (p) => {
  const dupla = p.pessoas.length > 1, w = dupla ? 760 : 600;
  return `${faixa('os designers · um prêmio pra cada')}
  <div class="abs caixa pop" style="left:120px;top:96px;width:${w}px;height:900px;border:6px solid var(--tinta);box-shadow:16px 16px 0 var(--lima);display:flex;flex-direction:column">
    <div style="background:var(--lima);color:var(--tinta);padding:16px 24px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:22px;letter-spacing:.12em">prêmio</span><span style="font-size:22px">${p.n}/${p.total}</span></div>
    <div style="display:flex">${p.pessoas.map((id) => `<img src="${foto(id)}" alt="" style="width:${(w - 12) / p.pessoas.length}px;height:440px;object-fit:cover">`).join('')}</div>
    <div style="padding:28px;display:flex;flex-direction:column;gap:18px">
      ${PX(p.pessoas.map(nomeDe).join(' & '), 72)}
      ${p.stats.map(([k, v]) => `<div style="display:flex;justify-content:space-between;align-items:baseline;font-size:30px;border-top:3px solid #fff;padding-top:14px"><span>${esc(k)}</span>${PX(esc(v), 48)}</div>`).join('')}
      ${p.nota ? `<span style="font-size:28px;line-height:1.3;border-top:3px solid #fff;padding-top:14px">${br(p.nota)}</span>` : ''}
    </div></div>
  <div class="abs" style="left:${w + 220}px;top:140px;width:${1800 - w - 220}px;display:flex;flex-direction:column;gap:40px">
    ${PX(br(p.titulo), p.titulo.length > 22 ? 96 : 128, 'line-height:.95')}
    <span style="font-size:44px;line-height:1.35;color:#fff">${br(p.texto)}</span>
  </div>
  ${p.narrador ? `<div class="narr" style="left:${w + 100}px;width:${1920 - w - 100}px"><img src="assets/ui/mike-3d.png" alt=""><div class="balao" style="white-space:normal;max-width:${1920 - w - 420}px">${esc(p.narrador)}</div><div class="rabo"></div><div class="rabo"></div></div>` : ''}`;
};

R.placar = (p) => `${faixa('placar da noite')}<div class="abs" style="left:120px;top:120px"><span style="font-size:40px">a sala acertou</span>${PX('<span data-placar>…</span>', 300, 'display:block;line-height:.9;color:var(--lima)')}</div>
  <div class="abs" data-blocos style="left:1100px;top:160px;width:700px;display:flex;flex-direction:column;gap:24px"></div>
  ${p.parcial ? '<div class="abs" data-top3 style="left:120px;top:520px;display:flex;flex-direction:column;gap:16px"></div>' : ''}
  ${p.parcial || p.kermit ? '<img class="abs" src="assets/ui/kermit.gif" alt="" style="right:120px;bottom:90px;height:300px;width:auto">' : ''}${narrador(p.narrador, p.parcial)}`;
async function preencherPlacar() {
  const todos = await lerVotos();
  const blocos = {};
  ROTEIRO.filter((p, i) => COM_RESPOSTA.includes(p.tipo) && i < estado.passo).forEach((p) => {
    const vs = todos.filter((v) => v.passo === p.id); const b = (blocos[p.bloco] = blocos[p.bloco] || { ok: 0, n: 0 });
    b.ok += acertos(p, vs); b.n += vs.length;
  });
  const tot = Object.values(blocos).reduce((a, b) => ({ ok: a.ok + b.ok, n: a.n + b.n }), { ok: 0, n: 0 });
  const el = tela.querySelector('[data-placar]'); if (el) el.textContent = pct(tot.ok, tot.n) + '%';
  const bl = tela.querySelector('[data-blocos]');
  const t3 = tela.querySelector('[data-top3]');
  if (t3) { const r = (await ranking()).filter((x) => x.pts > 0).slice(0, 3);
    t3.innerHTML = `<span style="font-size:28px;letter-spacing:.08em">top 3 até agora</span><div style="display:flex;gap:32px">${r.map((x, i) => `<div class="pop" style="display:flex;flex-direction:column;gap:8px;animation-delay:${i * 150}ms">
      <img src="${foto(x.id)}" alt="" style="width:150px;height:150px;object-fit:cover;${i ? '' : 'outline:6px solid var(--lima)'}">
      <div style="display:flex;align-items:baseline;gap:10px">${PX(`${i + 1}º`, 40, i ? '' : 'color:var(--lima)')}${PX(esc(nomeDe(x.id)), 36)}</div><span style="font-size:22px">${x.pts} ${x.pts === 1 ? 'ponto' : 'pontos'}</span></div>`).join('') || '<span style="font-size:28px">ninguém pontuou ainda</span>'}</div>`; }
  if (bl) bl.innerHTML = Object.entries(blocos).map(([n, b]) => `<div><div style="display:flex;justify-content:space-between;font-size:32px"><span>${esc(n)}</span>${PX(pct(b.ok, b.n) + '%', 32)}</div><div style="height:20px;background:rgba(255,255,255,.35);margin-top:8px"><div style="width:${pct(b.ok, b.n)}%;height:20px;background:var(--tinta)"></div></div></div>`).join('');
}

// ---------- vencedor da noite: acerto vale 5 a 1 pela ordem de voto; nos chutes, 5 a 1 pros 5 mais próximos. desempate: soma das distâncias nos chutes
async function ranking() {
  const todos = await lerVotos(); const pts = {}, dist = {};
  PESSOAS.filter((x) => !FORA_DO_RANKING.includes(x.id)).forEach((x) => { pts[x.id] = 0; dist[x.id] = 0; });
  ROTEIRO.forEach((p) => {
    const vs = todos.filter((v) => v.passo === p.id && v.pessoa in pts);
    // acerto vale mais pra quem votou antes: 5, 4, 3, 2 e 1 ponto do 5º acerto em diante
    if (COM_RESPOSTA.includes(p.tipo)) vs.filter((v) => v.valor === String(p.correta)).sort((a, b) => new Date(a.criado) - new Date(b.criado))
      .forEach((v, i) => (pts[v.pessoa] += Math.max(1, 5 - i)));
    if (p.tipo === 'chute') {
      const d = (v) => Math.abs(+v.valor - p.real);
      [...vs].sort((a, b) => d(a) - d(b)).slice(0, 5).forEach((v, i) => (pts[v.pessoa] += 5 - i));
      Object.keys(pts).forEach((id) => { const v = vs.find((x) => x.pessoa === id); dist[id] += v ? d(v) / (p.max - p.min) : 1; });
    }
  });
  return Object.keys(pts).map((id) => ({ id, pts: pts[id], dist: dist[id] })).sort((a, b) => b.pts - a.pts || a.dist - b.dist);
}
R.podio = (p) => `${faixa('o vencedor')}
  <h1 class="abs px" style="left:0;top:90px;width:1920px;text-align:center;margin:0;font-size:96px;line-height:1">quem mais conhece o time?</h1>
  <div class="abs" data-podio style="left:0;top:200px;width:1920px;height:840px"></div>`;
async function preencherPodio(p) {
  const r = await ranking(), el = tela.querySelector('[data-podio]'); if (!el || passo() !== p) return;
  const col = (pos, x, alt) => { const t = r[pos - 1], vis = pos >= p.ate && t;
    return `<div class="abs ${vis && pos === p.ate ? 'pop' : ''}" style="left:${x}px;bottom:0;width:440px;display:flex;flex-direction:column;align-items:center;gap:14px">
      ${vis ? `<img src="${foto(t.id)}" alt="" style="width:${pos === 1 ? 380 : 300}px;height:${pos === 1 ? 380 : 300}px;object-fit:cover;${pos === 1 ? 'outline:8px solid var(--lima)' : ''}">
        ${PX(esc(nomeDe(t.id)), pos === 1 ? 80 : 56)}<span style="font-size:28px">${t.pts} ${t.pts === 1 ? 'ponto' : 'pontos'}</span>`
      : `<div style="width:300px;height:300px;background:var(--tinta);display:flex;align-items:center;justify-content:center">${PX('?', 200, 'color:var(--lima)')}</div>`}
      <div style="width:440px;height:${alt}px;background:${pos === 1 ? 'var(--lima)' : 'var(--tinta)'};color:${pos === 1 ? 'var(--tinta)' : '#fff'};display:flex;justify-content:center;padding-top:16px">${PX(pos + 'º', 96)}</div></div>`; };
  el.innerHTML = col(2, 260, 160) + col(1, 740, 230) + col(3, 1220, 110);
}
R.vencedor = (p) => `${faixa('o vencedor')}
  <img class="abs chove" src="assets/ui/confete-pixel.svg" alt="" style="left:0;top:44px;width:1920px;height:300px;object-fit:cover">
  <div class="abs" data-vencedor style="left:0;top:0;width:1920px;height:1080px"></div>`;
async function preencherVencedor(p) {
  const r = await ranking(), el = tela.querySelector('[data-vencedor]'); if (!el || passo() !== p) return;
  const t = r[0]; if (!t) { el.innerHTML = `<span class="abs" style="left:120px;top:300px;font-size:40px">ninguém votou</span>`; return; }
  el.innerHTML = `<img class="abs pop" src="${foto(t.id)}" alt="" style="left:120px;top:160px;width:620px;height:620px;object-fit:cover;outline:10px solid var(--lima)">
    <img class="abs" src="assets/ui/icone-coroa.svg" alt="" style="left:80px;top:100px;width:140px;height:140px;transform:rotate(-12deg)">
    <div class="abs" style="left:820px;top:180px;width:1000px;display:flex;flex-direction:column;gap:24px">
      <span style="font-size:36px">${esc(p.categoria)}</span>
      ${PX(esc(nomeDe(t.id)), 220, 'color:var(--lima);line-height:.9')}
      <span style="font-size:40px;color:#fff">${t.pts} ${t.pts === 1 ? 'ponto' : 'pontos'}</span>
      <div class="caixa" style="padding:32px;margin-top:24px"><span style="font-size:24px;letter-spacing:.1em">ganhou</span>${PX(esc(p.premio), 64, 'display:block;margin-top:10px;line-height:1.05')}</div>
    </div>
    <img class="abs" src="assets/ui/chimpanze-g.webp" alt="" style="left:1160px;top:840px;width:300px;height:auto">
    <img class="abs" src="assets/ui/lobo.webp" alt="" style="left:1450px;top:820px;height:240px;width:auto">
    <img class="abs" src="assets/ui/barriguinha.webp" alt="" style="left:1630px;top:830px;height:230px;width:auto">`;
  if (estado.extra?.vencedor !== t.id) { estado.extra = { sala: true, vencedor: t.id }; await mudarEstado({ extra: estado.extra }); }
}

// chuva constante de coraçõezinhos de pixel, depois do confete
const CORACAO = '<svg viewBox="0 0 7 6" shape-rendering="crispEdges"><path fill="currentColor" d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z"/></svg>';
const coracoes = () => `<div class="coracoes" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="left:${Math.round(40 + Math.random() * 1840)}px;width:${[14, 21, 28][i % 3]}px;color:${['#d6fd3a', '#ffffff', '#9f9afb'][i % 3]};animation-duration:${9 + Math.random() * 7}s;animation-delay:${Math.random() * 9}s">${CORACAO}</i>`).join('')}</div>`;
R.fimProposta = (p) => `${faixa('mike awards 2026 feat. amigo secreto y tanka')}
  <img class="abs" src="assets/ui/mike-3d.png" alt="mike" style="left:40px;top:150px;height:900px;width:auto">
  <span class="abs px pop" style="left:330px;top:80px;background:var(--tinta);color:#fff;font-size:30px;line-height:1.1;padding:14px 22px;max-width:420px;animation-delay:1s">${esc(p.narrador)}</span>
  <img class="abs" src="assets/ui/logo-lima.svg" alt="mike awards" style="left:760px;top:70px;width:1060px;height:340px;object-fit:contain;object-position:left center">
  <span class="abs px" style="left:760px;top:400px;font-size:170px;line-height:1;color:var(--lima)">acabou</span>
  <span class="abs pxo" style="left:1400px;top:470px;font-size:64px;line-height:1;color:#fff">até 2027</span>
  <img class="abs pop" src="assets/ui/grupo.jpg" alt="" style="left:770px;top:640px;height:210px;width:auto;animation-delay:.3s">
  <img class="abs pop" src="assets/ui/amigos.jpg" alt="" style="left:1340px;top:640px;height:210px;width:auto;animation-delay:.5s">
  <img class="abs pop" src="assets/ui/avatares.png" alt="" style="left:770px;top:880px;width:840px;height:auto;image-rendering:pixelated;animation-delay:.7s">
  <img class="abs" src="assets/ui/barriguinha.webp" alt="" style="left:1630px;top:920px;height:110px;width:auto">
  <img class="abs" src="assets/ui/chimpanze.webp" alt="" style="left:1715px;top:930px;width:110px;height:auto">
  <img class="abs" src="assets/ui/lobo.webp" alt="" style="left:1820px;top:925px;height:105px;width:auto">
  ${coracoes()}`;
// proposta experimental A: palavra gigante atrás, mike à esquerda cortado pela borda, logo cruzando, fotos como adesivos, personagens em fila
R.fimExperimental = () => `${faixa('mike awards 2026 feat. amigo secreto y tanka')}
  <span class="abs px" aria-hidden="true" style="left:700px;top:370px;width:1220px;text-align:center;font-size:420px;line-height:1;color:#c9c6ff;white-space:nowrap;letter-spacing:-.03em">acabou</span>
  <img class="abs" src="assets/ui/mike-3d.png" alt="mike" style="left:-200px;top:200px;height:1200px;width:auto">
  <div class="abs" style="left:50px;top:70px;transform:rotate(-6deg);z-index:3"><img class="pop" src="assets/ui/logo-lima.svg" alt="mike awards" style="width:760px;height:230px;object-fit:contain;animation-delay:.4s"></div>
  <div class="abs" style="left:870px;top:90px;transform:rotate(-4deg)"><img class="pop" src="assets/ui/grupo.jpg" alt="" style="width:660px;height:auto;animation-delay:.8s"></div>
  <div class="abs" style="right:70px;top:110px;transform:rotate(6deg)"><img class="pop" src="assets/ui/amigos.jpg" alt="" style="width:290px;height:auto;animation-delay:1s"></div>
  <div class="abs" style="right:90px;top:360px;transform:rotate(6deg)"><span class="px pop" style="display:block;background:#d6fd3a;color:#292d28;font-size:44px;line-height:1;padding:14px 22px;animation-delay:1.2s">até 2027</span></div>
  <img class="abs" src="assets/ui/avatares-sem-fundo.png" alt="" style="left:40px;top:905px;width:1500px;height:auto;image-rendering:pixelated;z-index:3">
  <div class="abs" style="right:30px;top:890px;z-index:3;display:flex;align-items:flex-end;gap:16px">
    <img class="dança" src="assets/ui/barriguinha.webp" alt="" style="height:150px"><img class="dança" src="assets/ui/chimpanze.webp" alt="" style="height:140px;margin-left:-50px;animation-delay:.2s"><img class="dança" src="assets/ui/lobo.webp" alt="" style="height:140px;margin-left:-60px;animation-delay:.4s"></div>
  ${coracoes()}`;

// proposta experimental B: palco. logo no letreiro, mike no centro partindo o "aca|bou", fotos penduradas num varal, personagens dançando no chão
R.fimPalco = () => `${faixa('mike awards 2026 feat. amigo secreto y tanka')}
  <div class="abs" style="left:560px;top:60px;width:800px;height:1020px;background:linear-gradient(#fff3,#fff0 85%);clip-path:polygon(38% 0,62% 0,100% 100%,0 100%)"></div>
  <img class="abs pop" src="assets/ui/logo-lima.svg" alt="mike awards" style="left:460px;top:60px;width:1000px;height:270px;object-fit:contain;filter:drop-shadow(10px 10px 0 #292d28)">
  <img class="abs" src="assets/ui/mike-3d.png" alt="mike" style="left:735px;top:340px;height:600px;width:auto">
  <span class="abs px" style="left:60px;top:380px;width:640px;text-align:right;font-size:300px;line-height:1;color:var(--lima)">aca</span>
  <span class="abs px" style="left:1230px;top:380px;font-size:300px;line-height:1;color:var(--lima)">bou</span>
  <span class="abs pxo" style="left:1250px;top:690px;font-size:64px;line-height:1;color:#fff">até 2027</span>
  <svg class="abs" width="1920" height="200" style="left:0;top:40px" aria-hidden="true"><path d="M0 40 Q230 150 470 60" stroke="#fff" stroke-width="4" fill="none"/><path d="M1450 60 Q1690 150 1920 40" stroke="#fff" stroke-width="4" fill="none"/></svg>
  <div class="abs balanca" style="left:80px;top:110px;transform-origin:50% 0"><img src="assets/ui/grupo.jpg" alt="" style="width:400px;height:auto;transform:rotate(-4deg)"></div>
  <div class="abs flutua" style="left:1530px;top:100px"><img src="assets/ui/amigos.jpg" alt="" style="width:310px;height:auto;transform:rotate(5deg)"></div>
  <div class="abs" style="left:70px;top:870px;display:flex;align-items:flex-end;gap:24px">
    <img class="dança" src="assets/ui/barriguinha.webp" alt="" style="height:180px"><img class="dança" src="assets/ui/chimpanze.webp" alt="" style="height:170px;animation-delay:.2s"><img class="dança" src="assets/ui/lobo.webp" alt="" style="height:170px;animation-delay:.4s"></div>
  <img class="abs" src="assets/ui/avatares-sem-fundo.png" alt="" style="left:1180px;top:975px;height:66px;width:auto;image-rendering:pixelated">
  ${coracoes()}`;
R.fim = (p) => `${faixa('mike awards 2026 feat. amigo secreto y tanka')}
  <img class="abs" src="assets/ui/logo-lima.svg" alt="mike awards" style="left:120px;top:70px;width:640px;height:260px;object-fit:contain;object-position:left center">
  <span class="abs px" style="left:110px;top:350px;font-size:190px;line-height:1;color:var(--lima)">acabou</span>
  <span class="abs pxo" style="left:120px;top:570px;font-size:72px;line-height:1;color:#fff">até 2027</span>
  <img class="abs" src="assets/ui/barriguinha.webp" alt="" style="left:1440px;top:905px;height:125px;width:auto">
  <img class="abs" src="assets/ui/chimpanze.webp" alt="" style="left:1560px;top:900px;width:150px;height:auto">
  <img class="abs" src="assets/ui/lobo.webp" alt="" style="left:1710px;top:900px;height:130px;width:auto">
  <img class="abs pop" src="assets/ui/grupo.jpg" alt="" style="right:110px;top:90px;height:330px;width:auto;animation-delay:.3s">
  <img class="abs pop" src="assets/ui/amigos.jpg" alt="" style="right:110px;top:440px;height:230px;width:auto;animation-delay:.5s">
  <img class="abs pop" src="assets/ui/avatares.png" alt="" style="left:300px;top:710px;width:1510px;height:auto;image-rendering:pixelated;animation-delay:.7s">
  ${coracoes()}${narrador(p.narrador, true)}`;

// ---------- música de fundo e volume
const som = new Audio(); som.loop = true; let somAtual = '';
let volume = 0.8; try { const v = parseFloat(localStorage.getItem('mike-volume')); if (!isNaN(v)) volume = v; } catch (e) {}
function aplicaVolume() { const v = APRESENTADOR ? 0 : volume; som.volume = v; tela.querySelectorAll('video, audio').forEach((m) => { m.volume = v; m.muted = APRESENTADOR || m.muted; }); }
// telas com vídeo ou áudio próprio pausam a música, que volta de onde parou na tela seguinte
const temSom = (p) => (p.tipo === 'chuva' && p.video) || p.audio || (p.tipo === 'premio' && p.video && revelado());
function tocaMusica(p) {
  const m = p.musica || '';
  if (m !== somAtual) { somAtual = m; if (!m) { som.pause(); return; } som.src = m; som.currentTime = 0; }
  if (!m) return;
  if (temSom(p)) som.pause(); else if (som.paused) { aplicaVolume(); som.play().catch(() => {}); }
}
// o navegador só libera o som depois da primeira tecla ou clique: aí a música da tela começa
['keydown', 'pointerdown'].forEach((ev) => addEventListener(ev, () => { const p = passo(); if (somAtual && som.paused && !temSom(p)) { aplicaVolume(); som.play().catch(() => {}); } }));
// barra que encolhe nos primeiros 35 s da end of beginning (fica em cima do volume)
const regressiva = document.createElement('div'); regressiva.className = 'regressiva'; regressiva.innerHTML = '<i></i>';
document.body.appendChild(regressiva);
setInterval(() => {
  const on = somAtual.includes('end-of-beginning') && !som.paused && som.currentTime < 35;
  regressiva.hidden = !on; if (on) regressiva.firstChild.style.width = `${(1 - som.currentTime / 35) * 100}%`;
}, 200);
// bolinha vermelha: o próximo slide é uma votação em que a rapidez do voto conta
const aviso = document.createElement('div'); aviso.className = 'aviso-rapidez'; aviso.hidden = true; document.body.appendChild(aviso);
const vol = document.createElement('label'); vol.className = 'volume';
vol.innerHTML = `<span aria-hidden="true">♪</span><input type="range" min="0" max="1" step="0.05" value="${volume}" aria-label="volume">`;
document.body.appendChild(vol);
const volIn = vol.querySelector('input');
volIn.addEventListener('input', () => { volume = +volIn.value; aplicaVolume(); try { localStorage.setItem('mike-volume', volume); } catch (e) {} });
volIn.addEventListener('change', () => volIn.blur());
volIn.addEventListener('keydown', (e) => e.stopPropagation());

// linha do tempo no rodapé: progresso, uma marca por abertura de dinâmica e o número do slide
const MARCAS = ROTEIRO.map((p, i) => (p.tipo === 'titulo' ? i : -1)).filter((i) => i >= 0);
function linhaDoTempo() {
  const n = ROTEIRO.length - 1, x = (i) => (i / n) * 100;
  return `<div class="tempo" aria-hidden="true"><div class="trilho-t"><div class="feito" style="width:${x(estado.passo)}%"></div>
    ${MARCAS.map((i) => `<i style="left:${x(i)}%"${i <= estado.passo ? ' class="ok"' : ''}></i>`).join('')}<b style="left:${x(estado.passo)}%"></b></div>
    <span>${estado.passo + 1}/${ROTEIRO.length}</span></div>`;
}

// chuva de confete de pixel ao entrar na tela
function chuvaConfete(p) {
  const cores = p.confete === 'arcoiris' ? ['#e40303', '#ff8c00', '#ffed00', '#008026', '#24408e', '#732982', '#ffffff'] : ['#d6fd3a', '#9f9afb', '#737bff', '#ffffff', '#292d28'], el = document.createElement('div');
  el.className = 'confete'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = Array.from({ length: 140 }, () => { const t = 10 + Math.round(Math.random() * 3) * 6;
    return `<i style="left:${Math.random() * 1920}px;width:${t}px;height:${t}px;background:${cores[Math.floor(Math.random() * cores.length)]};animation-duration:${2.2 + Math.random() * 2}s;animation-delay:${Math.random() * 0.9}s"></i>`; }).join('');
  tela.firstElementChild?.appendChild(el); setTimeout(() => el.remove(), 5500);
}

// ---------- render
function render() {
  if (estado.fase === 'revelado') { if (revelouEm.passo !== estado.passo) revelouEm = { passo: estado.passo, t: Date.now() }; } else revelouEm = { passo: -1, t: 0 };
  const p = passo();
  clearInterval(loopTimer);
  const html = (R[p.tipo] || R.capa)(p) + extras(p);
  tela.innerHTML = `<div class="tela ${p.tipo === 'quemfez' && p.formato === 'telao' && !revelado() ? 'preta' : ''} ${['lacre-feed', 'loop'].includes(p.tipo) ? 'escura' : ''}">${html}${linhaDoTempo()}</div>`;
  if (p.confete && ultimoAnimado !== estado.passo) chuvaConfete(p);
  animar();
  cronometro();
  tocaMusica(p); aplicaVolume();
  aviso.hidden = !COM_RESPOSTA.includes(ROTEIRO[estado.passo + 1]?.tipo);
  atualizaProximos();
  const lg = tela.querySelector('[data-legenda]'), vd = tela.querySelector('video');
  if (lg && vd && p.legenda) vd.addEventListener('timeupdate', () => { const f = p.legenda.find(([a, b]) => vd.currentTime >= a && vd.currentTime < b); lg.textContent = f ? f[2] : ''; });
  if (p.tipo === 'entrada') QRCode.toDataURL(SITE_URL, { margin: 1, width: 880, color: { dark: '#292d28', light: '#ffffff' } }).then((u) => { const q = document.getElementById('qr'); if (q) q.src = u; });
  if (p.tipo === 'placar') preencherPlacar();
  if (p.tipo === 'podio') preencherPodio(p);
  if (p.tipo === 'vencedor') preencherVencedor(p);
  if (p.tipo === 'loop') {
    let i = 0; const pre = p.imgs.map((src) => { const im = new Image(); im.src = src; return im; });
    loopTimer = setInterval(() => {
      const j = (i + 1) % p.imgs.length;
      Promise.resolve(pre[j].decode ? pre[j].decode() : null).catch(() => {}).then(() => {
        if (passo() !== p) return;
        transicao(() => { i = j; const im = tela.querySelector('[data-loop]'); const n = tela.querySelector('[data-loop-n]');
          if (im) im.src = p.imgs[i]; if (n) n.textContent = `${i + 1}/${p.imgs.length}`; });
      });
    }, 5000);
  }
}
// entrada em cascata + números contando
// a entrada escalonada roda só quando a tela muda; ao revelar, os elementos ficam parados
let ultimoAnimado = -1;
function animar() {
  const raiz = tela.firstElementChild; if (!raiz) return;
  let i = 0; const nova = ultimoAnimado !== estado.passo; ultimoAnimado = estado.passo;
  [...raiz.children].forEach((el) => {
    if (!nova) return;
    if (el.classList.contains('faixa') || el.classList.contains('narr') || el.classList.contains('pop') || el.classList.contains('chove') || el.classList.contains('trilha') || el.classList.contains('tempo')) return;
    const fundo = el.tagName === 'IMG' && (el.style.inset === '0px' || el.getAttribute('style')?.includes('inset:0'));
    if (fundo || (el.getAttribute('style') || '').includes('transform') || el.classList.contains('balanca') || el.classList.contains('flutua') || el.classList.contains('pisca')) return;
    el.classList.add('entra'); el.style.animationDelay = `${i++ * 90}ms`;
    el.querySelectorAll(':scope > .grade > *, :scope.grade > *').forEach((g, j) => { g.classList.add('entra'); g.style.animationDelay = `${i * 90 + j * 50}ms`; });
  });
  if (nova) raiz.querySelectorAll('.grade > *').forEach((g, j) => { if (!g.classList.contains('entra')) { g.classList.add('entra'); g.style.animationDelay = `${200 + j * 50}ms`; } });
  raiz.querySelectorAll('[data-conta]').forEach((el) => {
    const alvo = +el.dataset.conta, passos = 14; let k = 0;
    const t = setInterval(() => { k++; el.textContent = Math.round((alvo * k) / passos).toLocaleString('pt-BR'); if (k >= passos) clearInterval(t); }, 70);
  });
}
// transição de pixels entre telas
function transicao(troca) {
  const palco = document.getElementById('palco');
  const t = document.createElement('div'); t.id = 'trans';
  const cores = ['#d6fd3a', '#737bff', '#9f9afb', '#292d28'];
  t.innerHTML = Array.from({ length: 144 }, () => `<i style="background:${cores[Math.floor(Math.random() * 4)]};animation-delay:${Math.floor(Math.random() * 6) * 50}ms"></i>`).join('');
  palco.appendChild(t);
  setTimeout(troca, 330);
  setTimeout(() => t.remove(), 1100);
}
function cronometro() {
  tela.querySelectorAll('[data-crono]').forEach((el) => {
    let r = Math.max(0, Math.floor((+el.dataset.crono - Date.now()) / 1000));
    const a = Math.floor(r / 31536000); r -= a * 31536000; const d = Math.floor(r / 86400); r -= d * 86400;
    const h = Math.floor(r / 3600); r -= h * 3600; const m = Math.floor(r / 60), sg = r - m * 60;
    el.innerHTML = [[a, 'anos'], [d, 'dias'], [h, 'h'], [m, 'min'], [sg, 's']].map(([v, u]) => `<span style="display:flex;flex-direction:column">${PX(String(v).padStart(2, '0'), 64, 'color:var(--lima);line-height:1')}<span style="font-size:20px">${u}</span></span>`).join('');
  });
}
setInterval(cronometro, 1000);
function atualizaContador() { tela.querySelectorAll('[data-n]').forEach((e) => (e.textContent = votos.length)); }
setInterval(() => {
  const p = passo(); const t = tela.querySelector('[data-timer]'); if (!t || !p.tempo) return;
  const resta = Math.max(0, p.tempo - Math.floor((Date.now() - new Date(estado.aberto_em).getTime()) / 1000));
  t.textContent = String(resta).padStart(2, '0'); t.classList.toggle('urgente', resta <= 3);
  if (resta === 0 && !revelado() && !APRESENTADOR && autoRevelado !== estado.passo) { autoRevelado = estado.passo; setTimeout(() => { if (!revelado() && passo() === p) alternarRevela(); }, 1200); }
}, 250);

async function carregarVotos() { votos = VOTAVEIS.includes(passo().tipo) ? await lerVotos(passo().id) : []; }

async function irPara(i) {
  i = Math.max(0, Math.min(ROTEIRO.length - 1, i));
  estado = { ...estado, passo: i, fase: 'aberto', aberto_em: new Date().toISOString(), extra: {} };
  await carregarVotos(); transicao(render);
  ultimaEscrita = Date.now();
  await mudarEstado({ passo: i, fase: 'aberto', aberto_em: estado.aberto_em, extra: {} });
}
async function alternarRevela() {
  const p = passo(); if (!VOTAVEIS.includes(p.tipo)) return;
  await carregarVotos();
  estado.fase = revelado() ? 'aberto' : 'revelado';
  let extra = {};
  if (estado.fase === 'revelado' && p.tipo === 'premio') extra = { sala: true, vencedor: p.modo === 'pessoa' ? (topPessoa()[0] || {}).id || null : null };
  estado.extra = extra;
  render();
  ultimaEscrita = Date.now();
  await mudarEstado({ fase: estado.fase, extra });
}

addEventListener('keydown', async (e) => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown') {
    // em tela de votação, a primeira seta revela o resultado; a segunda vai para a próxima tela
    if (VOTAVEIS.includes(passo().tipo) && !revelado()) alternarRevela(); else irPara(estado.passo + 1);
  }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') irPara(estado.passo - 1);
  else if (e.key === ' ') { e.preventDefault(); alternarRevela(); }
  else if (e.key === 'z') { if (confirm('zerar os votos desta tela?')) { await zerarVotos(passo().id); votos = []; render(); } }
  else if (e.key === 'f') document.documentElement.requestFullscreen?.();
  else if (e.key === 'p' && !APRESENTADOR) window.open(location.pathname + '?apresentador', 'apresentador', 'popup,width=1280,height=760');
  else if (e.key === 'h') { const a = document.getElementById('ajuda'); a.hidden = !a.hidden; }
});

// ---------- tempo real
ouvirVotos(async (ev) => {
  const p = passo(); const row = ev.new && ev.new.passo ? ev.new : ev.old;
  if (!row || row.passo !== p.id) return;
  await carregarVotos(); atualizaContador();
  if (revelado()) render();
});
// segue o estado quando outra janela (telão ou apresentador) muda de slide ou revela
ouvirEstado(async (novo) => {
  if (!novo || Date.now() - ultimaEscrita < 1500) return;
  if (novo.passo === estado.passo && novo.fase === estado.fase) return;
  const mudou = novo.passo !== estado.passo;
  estado = { ...estado, ...novo };
  await carregarVotos();
  if (mudou) transicao(render); else render();
});

// apresentador: próximos slides, bem discretos, no canto de baixo
const rotulo = (p) => String(p.titulo || p.pergunta || p.fato || p.categoria || p.palavra || (p.pessoas || []).map(nomeDe).join(' & ') || p.tipo).replace(/\n/g, ' ');
const proximos = document.createElement('div');
proximos.className = 'proximos'; proximos.hidden = !APRESENTADOR; document.body.appendChild(proximos);
function atualizaProximos() {
  if (!APRESENTADOR) return;
  proximos.innerHTML = [1, 2, 3].map((k) => ROTEIRO[estado.passo + k] ? `<span>${estado.passo + k + 1} · ${esc(rotulo(ROTEIRO[estado.passo + k]))}</span>` : '').join('') || '<span>fim</span>';
}
// telão com uma segunda tela ligada: lembrete discreto de que o p abre a prévia
const dica = document.createElement('div'); dica.className = 'dica-p'; dica.textContent = 'p · abrir prévia'; dica.hidden = true; document.body.appendChild(dica);
const olhaTelas = () => { dica.hidden = APRESENTADOR || !window.screen.isExtended; };
olhaTelas(); try { window.screen.addEventListener('change', olhaTelas); } catch (e) {}

sala(null, {
  onPresenca: (nomes) => { presentes = nomes.filter((n) => n !== 'telao');
    const l = tela.querySelector('[data-lista]'); if (l) l.innerHTML = listaPresenca();
    const n = tela.querySelector('[data-presentes]'); if (n) n.textContent = presentes.length; },
  onFigurinha: ({ fig }) => {
    if (!FIGURINHAS.includes(fig)) return;
    const im = document.createElement('img'); im.className = 'fig'; im.src = `assets/fig/${fig}`; im.alt = '';
    im.style.left = 80 + Math.random() * 1600 + 'px'; figs.appendChild(im); setTimeout(() => im.remove(), 4200);
  },
});

(async () => {
  const e = await lerEstado(); if (e) estado = { ...estado, ...e };
  await carregarVotos(); render();
  document.getElementById('ajuda').hidden = APRESENTADOR; setTimeout(() => (document.getElementById('ajuda').hidden = true), 8000);
})();
