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
  { autor: 'jp', img: 'assets/ids/jp-telao.jpg', formato: 'telao' },
  { autor: 'felipe', img: 'assets/ids/poster.jpg', formato: 'poster' },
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
  { pessoas: ['gabi-mattar'], titulo: 'máquina', stats: [['cards', '~1 em 4'], ['urgências', '100']] },
  { pessoas: ['rafa'], titulo: 'filma e edita', stats: [['cards em março', '123']] },
  { pessoas: ['bea'], titulo: 'rainha dos kvs', stats: [['kvs', '55']] },
  { pessoas: ['brunao'], titulo: 'rei dos reels', stats: [['reels', '90+'], ['urgentes', '~1 em 5']] },
  { pessoas: ['gabi-nacif'], titulo: 'domou a espm', stats: [['telões', '46'], ['jp', 'chupa']] },
  { pessoas: ['pedro', 'nena'], titulo: 'duplinha cu-nt', stats: [['pico', 'set a dez']] },
  { pessoas: ['jp'], titulo: 'keep in motion', stats: [['cards num dia', '23'], ['telões', '58']] },
];

const P = [];
P.push({ id: 'capa', tipo: 'capa' });
P.push({ id: 'entrada', tipo: 'entrada' });

// 1ª temporada
P.push({ id: 'lacre', tipo: 'opcoes', bloco: 'maior lacre', faixa: '1ª temporada', pergunta: 'qual foi o maior lacre de 2026?',
  opcoes: ['malévola no egito', 'show do tim maia no novo anhangabaú', 'nova id da toy!'], correta: 2, tempo: 10 });
P.push({ id: 'lacre-feed', tipo: 'lacre-feed' });
P.push({ id: 'quemfez-titulo', tipo: 'titulo', faixa: '1ª temporada', titulo: 'quem que fez?', sub: 'uma id por vez. vota em quem você acha que fez.' });
QUEM_FEZ.forEach((q, i) => P.push({ id: 'qf-' + q.autor, tipo: 'quemfez', bloco: 'quem que fez?', n: i + 1, total: QUEM_FEZ.length, ...q, correta: q.autor }));
P.push({ id: 'queridinha', tipo: 'opcoes', bloco: 'id queridinha', faixa: '1ª temporada', pergunta: 'qual turma tem a id queridinha de 2026?', sub: '(entre nós)',
  opcoes: ['espm 27.2 encore', 'espm 26.2', 'ibmec 2026', 'fmj 53'], correta: 0, tempo: 10, narrador: 'somos todos viúvos e viúvas' });
P.push({ id: 'queridinha-loop', tipo: 'loop', faixa: 'espm 27.2 encore',
  imgs: ['espm-encore-bea', 'espm-encore-bruno', 'espm-bea', 'espm-bruno', 'espm-rafa'].map((n) => `assets/encore/${n}.jpg`) });

// 2ª temporada
P.push({ id: 'verdade-titulo', tipo: 'titulo', faixa: '2ª temporada', titulo: 'os de verdade eu sei quem são', sub: 'você conhece seu amigo? cada rosto vale uma vez.' });
FATOS.forEach(([pessoa, fato], i) => P.push({ id: 'fato-' + pessoa, tipo: 'fato', bloco: 'os de verdade', n: i + 1, total: FATOS.length, fato, correta: pessoa }));
P.push({ id: 'premios-titulo', tipo: 'titulo', faixa: '2ª temporada', titulo: 'prêmios', sub: 'vota no celular. pode votar em você.' });
PREMIOS.forEach((p, i) => P.push({ id: 'premio-' + i, tipo: 'premio', ...p }));
CHUVA.forEach((c, i) => P.push({ id: 'chuva-' + i, tipo: 'chuva', i }));

// números legais
P.push({ id: 'num-abertura', tipo: 'num-abertura' });
P.push({ id: 'chute-cards', tipo: 'chute', pergunta: 'quantos cards o time fez em 2026?', real: 3481, min: 0, max: 6000, passo: 50,
  premio: 'quem cravar ganha day off no aniversário' });
P.push({ id: 'top-categorias', tipo: 'top-categorias' });
P.push({ id: 'dados-curiosos', tipo: 'dados-curiosos', narrador: 'ninguém tá puro' });
ERROS.forEach((e, i) => P.push({ id: 'erro-' + i, tipo: 'erro', bloco: 'escreveu errado', n: i + 1, total: ERROS.length, ...e, correta: e.real ? 'real' : 'inventado' }));
P.push({ id: 'einstein', tipo: 'einstein' });
CARDS.forEach((c, i) => P.push({ id: 'card-' + i, tipo: 'card', n: i + 1, total: CARDS.length, ...c }));

// fim
P.push({ id: 'placar', tipo: 'placar' });
P.push({ id: 'fim', tipo: 'fim', narrador: 'agora vão trocar presente que o mike tá de olho' });

export const ROTEIRO = P;
export const VOTAVEIS = ['opcoes', 'quemfez', 'fato', 'premio', 'chute', 'erro'];
export const COM_RESPOSTA = ['opcoes', 'quemfez', 'fato', 'erro'];
export const normaliza = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
