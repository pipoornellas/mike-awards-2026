// Roteiro da noite. Cada item é uma tela do telão, na ordem.
// Para mudar textos, números ou ordem, edite só este arquivo.

export const PESSOAS = [
  { id: 'felipe', nome: 'felipe' },
  { id: 'bea', nome: 'bea' },
  { id: 'brunao', nome: 'brunão' },
  { id: 'gabi-mattar', nome: 'gabi mattar' },
  { id: 'isa', nome: 'isa' },
  { id: 'gabi-nacif', nome: 'gabi nacif' },
  { id: 'rafa', nome: 'rafa' },
  { id: 'jp', nome: 'jp' },
  { id: 'pedro', nome: 'pedro' },
  { id: 'nena', nome: 'nena' },
];
export const nomeDe = (id) => (PESSOAS.find((p) => p.id === id) || { nome: id }).nome;
export const foto = (id) => `assets/fotos/${id}.jpg`;

export const FIGURINHAS = ['gnomo.webp', 'danca.webp', 'lobo.gif', 'bateria.webp', 'tigre.webp', 'serve.gif'];

// Resultado do formulário (chuva de prêmios). Preencha o top 3 de cada um.
export const CHUVA = [
  { categoria: 'brisa do ano', top: ['[resposta]', '[resposta]', '[resposta]'] },
  { categoria: 'meme do ano', top: ['[resposta]', '[resposta]', '[resposta]'] },
  { categoria: 'música do ano', top: ['[resposta]', '[resposta]', '[resposta]'] },
  { categoria: 'sonoplastia do ano', top: ['[resposta]', '[resposta]', '[resposta]'] },
  { categoria: 'melhor dia do ano', top: ['[resposta]', '[resposta]', '[resposta]'] },
  { categoria: 'comissão mais osso', top: ['[resposta]', '[resposta]', '[resposta]'] },
  { categoria: 'comissão amorzinho', top: ['[resposta]', '[resposta]', '[resposta]'] },
];

const QUEM_FEZ = [
  { autor: 'bea', img: 'assets/ids/bea.jpg', formato: 'cheia' },
  { autor: 'brunao', img: 'assets/ids/brunao.jpg', formato: 'cheia' },
  { autor: 'rafa', img: 'assets/ids/rafa.jpg', formato: 'cheia' },
  { autor: 'gabi-mattar', img: 'assets/ids/gabi-mattar.jpg', formato: 'cheia' },
  { autor: 'gabi-nacif', img: 'assets/ids/gabi-nacif.jpg', formato: 'cheia' },
  { autor: 'pedro', img: 'assets/ids/pedro.jpg', formato: 'cheia' },
  { autor: 'nena', img: 'assets/ids/nena.jpg', formato: 'cheia' },
  { autor: 'jp', img: 'assets/ids/jp-telao.jpg', video: 'assets/ids/jp-telao.mp4', formato: 'telao' },
  { autor: 'felipe', img: 'assets/ids/poster.jpg', formato: 'poster', narrador: 'pAi......' },
];

const FATOS = [
  ['felipe', 'quem vestiu mais azul?'],
  ['bea', 'quem quebrou mais ônibus?'],
  ['brunao', 'quem virou avô de gato?'],
  ['gabi-mattar', 'quem tomou mais susto e deu risada?'],
  ['gabi-nacif', 'quem passou mais raiva com a rub?'],
  ['rafa', 'quem gosta mais do breno, do grupo mais que nosso?'],
  ['jp', 'quem tomou mais shake às 18h30 ouvindo menos é mais?'],
  ['pedro', 'quem serviu mais cuntynho?'],
  ['nena', 'quem mais andou na linha vermelha vestido de cordeirinho do sacrifício?'],
  ['isa', 'quem comprou mais na bershka?'],
];

const PREMIOS = [
  { categoria: 'pessoa mais estilosa', modo: 'pessoa' },
  { categoria: 'criador de gírias e piadas internas', modo: 'pessoa' },
  { categoria: 'arroz de festa', modo: 'pessoa' },
  { categoria: 'comediante', modo: 'pessoa' },
  { categoria: 'atraso do ano', modo: 'pessoa', sub: 'atraso ou personalidade forte?' },
  { categoria: 'pontualidade do ano', modo: 'pessoa' },
  { categoria: 'melhor almoço da adri', modo: 'texto' },
  { categoria: 'item de decoração da sala mais carismático', modo: 'texto' },
];

const ERROS = [
  { palavra: 'LOGINHA', real: true, revela: 'apareceu em 4 cards', tags: ['belas artes', 'inteli', 'psicopuc 27', 'fdsbc 59'] },
  { palavra: 'FOMRATURA', real: false },
  { palavra: 'INTIRUCIONAL', real: true, revela: 'e o primo INTITUCIONAL apareceu 3 vezes' },
  { palavra: 'ESTROIES', real: false },
  { palavra: 'PORDUTOS', real: true, revela: 'e também saiu PROUTOS' },
  { palavra: 'BRANDIGUIDE', real: true },
];

const CARDS = [
  { pessoas: ['gabi-mattar'], titulo: 'uma máquina, uma besta enjaulada!', texto: 'maior entrega de cards do ano, cerca de 1 em cada 4. é também quem mais recebeu urgências: 100!',
    stats: [['cards do ano', '~1 em 4'], ['urgências', '100']], narrador: 'bombeira master, obrigado diva' },
  { pessoas: ['rafa'], titulo: 'filma e edita', texto: 'é o bixão memo ein. deu a vida em março: entregou simplesmente 123 cards.',
    stats: [['cards em março', '123']], narrador: 'e ainda sobrou fôlego pra fazer as coberturas do ano kkkkk' },
  { pessoas: ['bea'], titulo: 'rainha dos kvs', texto: '55 kvs. você piscou, ela entrega mais um kv fancy chique luxo espacial cunt smart líquido moderno fresh 4d refinado crispy bonito priti.',
    stats: [['kvs', '55']], narrador: 'palmas pra ela, ela é foda…' },
  { pessoas: ['brunao'], titulo: 'rei dos reels', texto: 'mais de 90 reels, entre animados e filmados. quase 1 em cada 5 cards dele foi urgente.',
    stats: [['reels', '90+'], ['urgentes', '~1 em 5']], narrador: 'pode reclamar, bruno, você merece' },
  { pessoas: ['gabi-nacif'], titulo: 'ela domou a espm :o', texto: 'nossa especialista em fazer telão lindo, com 46 (chupa jp).',
    stats: [['telões', '46']], narrador: 'tinha até esquecido o que era um kv né kkkk' },
  { pessoas: ['pedro', 'nena'], titulo: 'duplinha cu-nt', texto: 'pedro e nena mal chegaram e cresceram muito no segundo semestre: de setembro a dezembro foi o pico deles.',
    stats: [['pico', 'set a dez']], narrador: 'divaram muito, crianças, sigam assim <3' },
  { pessoas: ['jp'], titulo: 'keep in motion', texto: 'maior número de cards de um designer num dia só: 23. também é quem mais fez telão: 58.',
    stats: [['cards num dia', '23'], ['telões', '58']], narrador: 'ok pessoal, aqui podemos ver que ele só farmou telão… valeu jp' },
];

// números legais: os números que viram chute (a sala chuta antes, o telão revela)
const CHUTES = {
  cards: { pergunta: 'quantos cards o time fez em 2026?', real: 3481, min: 0, max: 6000, passo: 50, unidade: 'cards',
    texto: 'cerca de 300 por mês e uns 15 por dia útil.', premio: 'quem cravar ganha day off no aniversário' },
  pontos: { pergunta: 'quantos pontos o time produziu em 2026?', real: 867, sufixo: ' mil', min: 0, max: 2000, passo: 10, unidade: 'mil pontos produzidos',
    texto: 'em mais de 150 turmas atendidas.', narrador: 'vale um playstation?' },
  urgencias: { pergunta: 'quantas urgências foram aprovadas em 2026?', real: 427, min: 0, max: 1000, passo: 5, unidade: 'urgências aprovadas',
    texto: 'mais ou menos 1 em cada 8 cards.' },
  dia: { pergunta: 'quantos pedidos chegaram no dia mais caótico do ano?', real: 56, min: 0, max: 150, passo: 1, unidade: 'pedidos num dia só',
    texto: 'oh abre alas! 11 de fevereiro, a quarta-feira antes do carnaval.', narrador: 'ninguém tá puro' },
};

// o ano em números que não vira chute
const NUMEROS = [
  { numero: 232, unidade: 'kvs entregues', texto: 'quase 20 por mês. o mês com mais kvs foi julho, com 36.' },
];

// dados curiosos (1 slide por tópico)
const CURIOSOS = [
  { titulo: 'pedidos de madrugada', blocos: [['201', 'pedidos criados entre meia-noite e 6h'], ['178', 'pedidos depois das 22h'], ['15h', 'o horário com mais pedidos'], ['terça', 'o dia em que mais se pede']] },
  { titulo: 'a turma que mais pediu', destaque: ['espm 26.2', '142 cards'], lista: [['ibmec 2026', '114'], ['fmj 53', '109'], ['direito puc 26', '108']] },
  { titulo: 'as turmas com mais alterações', blocos: [['fmj 53', '26 alterações'], ['espm 26.2', '26 alterações']], texto: 'empate técnico.' },
];

const P = [];
P.push({ id: 'capa', tipo: 'capa' });
P.push({ id: 'entrada', tipo: 'entrada' });

// 1ª temporada
P.push({ id: 'temporada-1', tipo: 'titulo', faixa: '1ª temporada', titulo: '1ª temporada', sub: 'maior lacre, quem que fez? e a id queridinha.' });
P.push({ id: 'lacre-titulo', tipo: 'titulo', num: 1, faixa: '1ª temporada', titulo: 'maior lacre', sub: '3 opções, uma correta. vota no celular.' });
P.push({ id: 'lacre', tipo: 'opcoes', bloco: 'maior lacre', faixa: '1ª temporada', pergunta: 'qual foi o maior lacre de 2026?',
  opcoes: ['malévola no egito', 'show do tim maia no novo anhangabaú', 'nova id da toy!'], correta: 2, tempo: 10, narrador: 'lacre de la lacre' });
P.push({ id: 'lacre-feed', tipo: 'lacre-feed' });
P.push({ id: 'quemfez-titulo', tipo: 'titulo', num: 2, faixa: '1ª temporada', titulo: 'quem que fez?', sub: 'uma id por vez. vota em quem você acha que fez.' });
QUEM_FEZ.forEach((q, i) => P.push({ id: 'qf-' + q.autor, tipo: 'quemfez', bloco: 'quem que fez?', n: i + 1, total: QUEM_FEZ.length, ...q, correta: q.autor }));
P.push({ id: 'queridinha-titulo', tipo: 'titulo', num: 3, faixa: '1ª temporada', titulo: 'id queridinha', sub: '(entre nós) 10 segundos pra responder.' });
P.push({ id: 'queridinha', tipo: 'opcoes', bloco: 'id queridinha', faixa: '1ª temporada', pergunta: 'qual turma tem a id queridinha de 2026?', sub: '(entre nós)',
  opcoes: ['espm 27.2 encore', 'espm 26.2', 'ibmec 2026', 'fmj 53'], correta: 0, tempo: 10, narrador: 'somos todos viúvos e viúvas' });
P.push({ id: 'queridinha-loop', tipo: 'loop', faixa: 'espm 27.2 encore',
  imgs: ['espm-encore-bea', 'espm-encore-bruno', 'espm-bea', 'espm-bruno', 'espm-rafa'].map((n) => `assets/encore/${n}.jpg`) });

P.push({ id: 'placar-1', tipo: 'placar' });

// 2ª temporada
P.push({ id: 'temporada-2', tipo: 'titulo', faixa: '2ª temporada', titulo: '2ª temporada', sub: 'os de verdade, prêmios e números legais.' });
P.push({ id: 'verdade-titulo', tipo: 'titulo', num: 4, faixa: '2ª temporada', titulo: 'os de verdade', destaque: 'eu sei quem são', sub: 'você conhece seu abigo?' });
// cada fato mostra os rostos numa ordem embaralhada (fixa, igual no telão e no celular)
const embaralha = (lista, semente) => { const a = [...lista]; let x = semente * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a; };
FATOS.forEach(([pessoa, fato], i) => P.push({ id: 'fato-' + pessoa, tipo: 'fato', bloco: 'os de verdade', n: i + 1, total: FATOS.length, fato, correta: pessoa,
  ordem: embaralha(PESSOAS.map((x) => x.id), i + 7) }));
P.push({ id: 'placar-2', tipo: 'placar' });
P.push({ id: 'premios-titulo', tipo: 'titulo', num: 5, faixa: '2ª temporada', titulo: 'prêmios', sub: 'vota no celular. pode votar em você.' });
PREMIOS.forEach((p, i) => P.push({ id: 'premio-' + i, tipo: 'premio', ...p }));
CHUVA.forEach((c, i) => P.push({ id: 'chuva-' + i, tipo: 'chuva', i }));

// números legais: abre com o chute, que já entrega o número na revelação
P.push({ id: 'numeros-titulo', tipo: 'titulo', num: 6, faixa: 'números legais', titulo: 'números legais', sub: 'chuta primeiro, descobre depois.' });
const chute = (k) => P.push({ id: 'chute-' + k, tipo: 'chute', bloco: 'chutes', ...CHUTES[k] });
chute('cards');
chute('pontos');
NUMEROS.forEach((n, i) => P.push({ id: 'numero-' + i, tipo: 'numero', n: i + 1, total: NUMEROS.length, ...n }));
chute('urgencias');
P.push({ id: 'top-categorias', tipo: 'top-categorias' });
CURIOSOS.forEach((c, i) => P.push({ id: 'curioso-' + i, tipo: 'curioso', n: i + 1, total: CURIOSOS.length, ...c }));
chute('dia');
ERROS.forEach((e, i) => P.push({ id: 'erro-' + i, tipo: 'erro', bloco: 'escreveu errado', n: i + 1, total: ERROS.length, ...e, correta: e.real ? 'real' : 'inventado' }));
P.push({ id: 'einstein', tipo: 'einstein' });
P.push({ id: 'designers-titulo', tipo: 'titulo', faixa: 'os designers', titulo: 'os designers', sub: 'um prêmio pra cada.' });
CARDS.forEach((c, i) => P.push({ id: 'card-' + i, tipo: 'card', n: i + 1, total: CARDS.length, ...c }));

// fim
P.push({ id: 'placar', tipo: 'placar' });
P.push({ id: 'fim', tipo: 'fim', narrador: 'agora vão trocar presente que o mike tá de olho' });

export const ROTEIRO = P;
export const VOTAVEIS = ['opcoes', 'quemfez', 'fato', 'premio', 'chute', 'erro'];
export const COM_RESPOSTA = ['opcoes', 'quemfez', 'fato', 'erro'];
export const normaliza = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
