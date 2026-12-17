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
export const foto = (id) => `assets/fotos/${id}.jpg?v=4`;

export const FIGURINHAS = ['gnomo.webp', 'danca.webp', 'leque.webp', 'bateria.webp', 'tigre.webp', 'serve.gif', 'deus.webp', 'macaco.webp', 'cachorro.webp', 'cunt.webp'];

// Resultado do formulário (chuva de prêmios). Preencha o top 3 de cada um.
// respostas do forms (organizadas com o felipe em 15/12). modo diz o tipo de slide.
export const CVNT = { categoria: 'pessoa mais cvnt', modo: 'pessoas', top: [['pedro', 5], ['gabi-nacif', 2], ['nena', 2]], narrador: 'todos servem', gif: 'assets/fig/leque.webp' };
export const CHUVA = [
  { categoria: 'brisa do ano', modo: 'lista', itens: [
    'jp e bea surpresos que o 100% do photoshop é o tamanho real da impressão',
    'malévola no egito e no afeganistão 💜',
    'as nossas conversas sobre como a ia vai destruir o mundo',
    'todos contra pex',
    'pôsteres personalizados',
    'jota',
    'alguma coisa absurda: putarias chocantes ou perguntas aleatórias',
    'cheguei na empresa em época de psicose política 🤓',
  ] },
  { categoria: 'meme do ano', modo: 'video', vertical: true, video: 'assets/chuva/meme-lobo.mp4', audio: 'assets/chuva/lobo-audio.m4a', vencedor: 'lobo dançante', sub: 'ikililiki', votos: 4, narrador: '• kom tanzen (ich will nicht)\n• kom trinken (ich will nicht)\n• kom schlärfen (ich will nicht)\n• kom spazieren (ich will nicht)',
    outros: ['simone e a caixa de pandora'] },
  { categoria: 'meme do ano', modo: 'video', video: 'assets/chuva/meme-timmaia.mp4', vencedor: 'morreu?!\nde covid?!', sub: 'tim maia morreu', votos: 4, narrador: 'kkkkkkkkk' },
  { categoria: 'meme do ano', modo: 'video', vertical: true, video: 'assets/chuva/meme-gnomio.mp4', vencedor: 'saaaaai gnomio', sub: 'o gnomo com ukulele', narrador: 'gnomio é bom d+' },
  { categoria: 'música do ano', modo: 'video', video: 'assets/chuva/musica-lobo.mp4', vencedor: 'ikililiki', sub: 'a do lobo', chimpanze: true, fala: 'essa eu sei kkk', audio: 'assets/chuva/lobo-audio.m4a' },
  { categoria: 'música do ano', modo: 'video', video: 'assets/chuva/musica-bc.mp4', vencedor: 'desce pra bc', sub: 'nóis vai descer, vai descer', chimpanze: true, fala: 'os cowboy vai litorando kkk' },
  { categoria: 'música do ano', modo: 'video', video: 'assets/chuva/musica-pecado.mp4', vencedor: 'p do pecado', sub: 'não gosto, mas fica na cabeça', chimpanze: true, fala: 'ala os corno kkkkk', formato: [1120, 560] },
  { categoria: 'música do ano', modo: 'video', video: 'assets/chuva/musica-tariflavio.mp4', vencedor: 'tariflávio bolsonaro\nna cabesssss', chimpanze: true, fala: 'fugiu kkkkkkkkk', formato: [700, 700], perto: true },
  { categoria: 'sonoplastia do ano', modo: 'video', video: 'assets/chuva/sonoplastia-bolsonaro.mp4', vencedor: 'bruno bolsonaro', sub: '"você é comunista!"', votos: 8, crono: { dias: 9455, desde: '2026-12-16T00:00:00-03:00', texto: 'pro bozo ser solto' } },
  { categoria: 'melhor dia do ano', modo: 'vencedor', vencedor: 'café com t,\ncom simone e aline', votos: 3, emoji: '😈', img: 'assets/chuva/cafe-com-t.jpg' },
  { categoria: 'comissão mais osso', modo: 'vencedor', vencedor: 'solaris', votos: 4, img: 'assets/chuva/solaris.jpg',
    outros: ['fmu 28', { texto: 'inteli (dos jogos vermelhos com a foto do lula) ☠️', img: 'assets/chuva/inteli.jpg' }, '\n', 'mobli', 'espm 26.2', 'ibmec 26', 'fau mack ou a mellis'] },
  { categoria: 'comissão amorzinho', modo: 'vencedor', vencedor: 't20', votos: 2, img: 'assets/chuva/t20.jpg',
    outros: ['"nenhuma, odeio todos" (2)', 'eca27', 'benjamin constant, nunca reclamaram de nada', 'ufscar aura, divos que fizeram feed de tarô 🥹', 'foc 2026, quem não pede nada', 'delittrus, vem com a d'] },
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
  { categoria: 'pessoa mais estilosa', modo: 'pessoa', narrador: 'cuntyssimo' },
  { categoria: 'criador de gírias e piadas internas', modo: 'pessoa', narrador: 'falei?' },
  { categoria: 'arroz de festa', modo: 'pessoa', narrador: 'nois vai desce' },
  { categoria: 'comediante', modo: 'pessoa', narrador: 'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk' },
  { categoria: 'atraso do ano', modo: 'pessoa', sub: 'atraso ou personalidade forte?', narrador: 'isso são horas???????' },
  { categoria: 'pontualidade do ano', modo: 'pessoa', narrador: 'dormiu na toy é' },
  { categoria: 'item de decoração da sala mais carismático', modo: 'texto', narrador: 'sdds malditinha' },
  { categoria: 'melhor almoço da adri', modo: 'texto', narrador: 'rafa, cade o tierlist????????', adri: 'tô de olho!', video: 'assets/chuva/adri.mp4',
    legenda: [[1.3, 4.4, 'olá galera da criação, beijão'], [4.5, 7.2, 'muito obrigada por 2026'], [7.3, 10.7, 'pela parceria, por tudo, ter vcs do meu lado'],
      [10.8, 12.3, 'obrigada por tudo'], [12.4, 15.5, 'que 2027 venha repleto de coisas boas'], [15.6, 18.1, 'EU AMO VOCÊS']] },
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
  { pessoas: ['gabi-mattar'], titulo: 'uma máquina,\numa besta enjaulada!', texto: 'maior entrega de cards do ano, cerca de 1 em cada 4. é também quem mais recebeu urgências: 100!',
    stats: [['cards do ano', '~1 em 4'], ['urgências', '100']], narrador: 'bombeira master, obrigado diva' },
  { pessoas: ['rafa'], titulo: 'filma e edita', texto: 'é o bixão memo ein. deu a vida em março: entregou simplesmente 123 cards.',
    stats: [['cards em março', '123']], nota: '7 coberturas e partindo para a oitava.\nboa sorte rafa!', narrador: 'e ainda sobrou fôlego pra fazer as coberturas do ano kkkkk' },
  { pessoas: ['bea'], titulo: 'rainha dos kvs', texto: '55 kvs. você piscou, ela entrega mais um kv fancy chique luxo espacial cunt smart líquido moderno fresh 4d refinado crispy bonito priti.',
    stats: [['kvs', '55'], ['ônibus quebrados', '8'], ['pôsteres criados', 'vários']], narrador: 'palmas pra ela, ela é foda…' },
  { pessoas: ['brunao'], titulo: 'rei dos reels', texto: 'mais de 90 reels, entre animados e filmados.\nquase 1 em cada 5 cards dele foi urgente.',
    stats: [['reels', '90+'], ['urgentes', '~1 em 5']], narrador: 'pode reclamar, bruno, você merece' },
  { pessoas: ['gabi-nacif'], titulo: 'ela domou a espm :o', texto: 'nossa especialista em fazer arte bonita\ne telão lindo, com 46 (chupa jp to chegando).',
    stats: [['telões', '46'], ['reels', '30']], narrador: 'tinha até esquecido o que era um kv né kkkk' },
  { pessoas: ['pedro', 'nena'], titulo: 'duplinha cu-nt', texto: 'pedro e nena mal chegaram e cresceram muito no segundo semestre, fazendo artes bonitas: de setembro a dezembro foi o pico deles.',
    stats: [['pico', 'set a dez']], narrador: 'divaram muito, crianças, sigam assim <3' },
  { pessoas: ['jp'], titulo: 'keep in motion', texto: 'maior número de cards de um designer num dia só: 23. também é quem mais fez telão: 58.',
    stats: [['cards num dia', '23'], ['telões', '58']], narrador: 'ok pessoal, aqui podemos ver que ele só farmou telão… valeu jp' },
];

// números legais: os números que viram chute (a sala chuta antes, o telão revela)
const CHUTES = {
  cards: { pergunta: 'quantos cards o time fez\nem 2026?', real: 3481, min: 0, max: 6000, passo: 50, unidade: 'cards',
    texto: 'cerca de 300 por mês e uns 15 por dia útil.', premio: 'quem cravar ganha day off no aniversário' },
  pontos: { pergunta: 'quantos pontos o time produziu em 2026?', real: 867, sufixo: ' mil', min: 0, max: 2000, passo: 10, unidade: 'mil pontos produzidos',
    texto: 'em mais de 150 turmas atendidas.', narrador: 'vale um playstation?' },
  kvs: { pergunta: 'quantos kvs o time\nentregou em 2026?', real: 232, min: 0, max: 500, passo: 1, unidade: 'kvs entregues',
    texto: 'quase 20 por mês. o mês com mais kvs foi julho, com 36.', narrador: 'É KV KRA K7 NÓSSASINHORA' },
  urgencias: { pergunta: 'quantas urgências foram aprovadas em 2026?', real: 427, min: 0, max: 1000, passo: 5, unidade: 'urgências aprovadas',
    texto: 'mais ou menos 1 em cada 8 cards.', narrador: 'se tudo é urgente, nada é urgente' },
  dia: { semPergunta: true, pergunta: 'quantos pedidos chegaram no dia mais caótico do ano?', real: 56, min: 0, max: 200, passo: 1, unidade: 'pedidos num dia só',
    texto: 'oh abre alas! 11 de fevereiro, a quarta-feira antes do carnaval.', narrador: 'ninguém tá puro' },
};


// dados curiosos (1 slide por tópico)
const CURIOSOS = [
  { titulo: 'pedidos de madrugada', blocos: [['201', 'pedidos criados entre meia-noite e 6h'], ['178', 'pedidos depois das 22h'], ['15h', 'o horário com mais pedidos'], ['terça', 'o dia em que mais se pede']], narrador: 'só trabalha sexta quem é desorganizado, né rafa' },
  { titulo: 'a turma que mais pediu', destaque: ['espm 26.2', '142 cards'], lista: [['ibmec 2026', '114'], ['fmj 53', '109'], ['direito puc 26', '108']] },
  { titulo: 'as turmas com mais alterações', blocos: [['fmj 53', '26 alterações'], ['espm 26.2', '26 alterações']], texto: 'empate técnico.', narrador: 'nessa altura do campeonato a espm deve ter passado.... preguiça de abrir o NFB pra ver....' },
];

const P = [];
P.push({ id: 'capa', tipo: 'capa' });
P.push({ id: 'entrada', tipo: 'entrada' });

// 1ª temporada
P.push({ id: 'temporada-1', tipo: 'titulo', faixa: '1ª temporada', titulo: '1ª temporada', sub: 'maior lacre, quem que fez? e a id queridinha.' });
P.push({ id: 'lacre-titulo', tipo: 'titulo', num: 1, faixa: '1ª temporada', titulo: 'maior lacre', sub: '3 opções, uma correta. vota no celular.' });
P.push({ id: 'lacre', tipo: 'opcoes', bloco: 'maior lacre', faixa: '1ª temporada', pergunta: 'qual foi o maior lacre de 2026?',
  opcoes: ['malévola no egito', 'show do tim maia no novo anhangabaú', 'nova id da toy!'], correta: 2, tempo: 15, narrador: 'lacre de la lacre' });
P.push({ id: 'lacre-feed', tipo: 'lacre-feed' });
P.push({ id: 'quemfez-titulo', tipo: 'titulo', num: 2, faixa: '1ª temporada', titulo: 'quem que fez?', sub: 'vota em quem você acha que fez.' });
QUEM_FEZ.forEach((q, i) => P.push({ id: 'qf-' + q.autor, tipo: 'quemfez', bloco: 'quem que fez?', n: i + 1, total: QUEM_FEZ.length, ...q, correta: q.autor }));
P.push({ id: 'queridinha-titulo', tipo: 'titulo', num: 3, faixa: '1ª temporada', titulo: 'id queridinha', sub: '(entre nós)' });
P.push({ id: 'queridinha', tipo: 'opcoes', bloco: 'id queridinha', faixa: '1ª temporada', pergunta: 'qual turma tem a id queridinha de 2026?', sub: '(entre nós)',
  opcoes: ['espm 26.2', 'ibmec 2026', 'fmj 53', 'espm 27.2 encore'], correta: 3, tempo: 10, narrador: 'somos todos viúvos e viúvas' });
P.push({ id: 'queridinha-loop', tipo: 'loop', faixa: 'espm 27.2 encore',
  imgs: ['espm-bea', 'espm-bruno', 'espm-rafa', 'espm-encore-bruno', 'espm-encore-bea'].map((n) => `assets/encore/${n}.jpg`) });

P.push({ id: 'placar-1', tipo: 'placar', narrador: 'caracas', parcial: true });

// 2ª temporada
P.push({ id: 'temporada-2', tipo: 'titulo', faixa: '2ª temporada', titulo: '2ª temporada', sub: 'os de verdade, prêmios e números legais.' });
P.push({ id: 'verdade-titulo', tipo: 'titulo', num: 4, faixa: '2ª temporada', titulo: 'os de verdade', destaque: 'eu sei quem são', sub: 'você conhece seu abigo?' });
// cada fato mostra os rostos numa ordem embaralhada (fixa, igual no telão e no celular)
const embaralha = (lista, semente) => { const a = [...lista]; let x = semente * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a; };
FATOS.forEach(([pessoa, fato], i) => P.push({ id: 'fato-' + pessoa, tipo: 'fato', bloco: 'os de verdade', n: i + 1, total: FATOS.length, fato, correta: pessoa,
  ordem: embaralha(PESSOAS.map((x) => x.id), i + 7) }));
P.push({ id: 'placar-2', tipo: 'placar', narrador: 'pooorra..........', parcial: true });
P.push({ id: 'premios-titulo', tipo: 'titulo', num: 5, faixa: '2ª temporada', titulo: 'prêmios', sub: 'pode votar em você.' });
// o almoço da adri fecha o bloco, depois da chuva e da pessoa mais cvnt
const ALMOCO = PREMIOS.findIndex((p) => p.categoria === 'melhor almoço da adri');
PREMIOS.forEach((p, i) => { if (i !== ALMOCO) P.push({ id: 'premio-' + i, tipo: 'premio', ...p }); });
CHUVA.forEach((c, i) => P.push({ id: 'chuva-' + i, tipo: 'chuva', ...c }));
P.find((p) => p.categoria === 'brisa do ano').musica0 = 'so-deus-sabe';
P.push({ id: 'cvnt-suspense', tipo: 'titulo', faixa: 'chuva de prêmios', titulo: 'quem aqui serviu?', destaque: 'e a pessoa mais cvnt do ano é…', sub: '' });
P.push({ id: 'chuva-cvnt', tipo: 'chuva', ...CVNT, confete: 'arcoiris' });
P.push({ id: 'premio-' + ALMOCO, tipo: 'premio', ...PREMIOS[ALMOCO] });

// números legais: abre com o chute, que já entrega o número na revelação
P.push({ id: 'numeros-titulo', tipo: 'titulo', num: 6, faixa: 'números legais', titulo: 'números legais', sub: 'chuta primeiro, descobre depois.' });
const chute = (k) => P.push({ id: 'chute-' + k, tipo: 'chute', bloco: 'chutes', ...CHUTES[k] });
chute('cards');
chute('pontos');
chute('kvs');
chute('urgencias');
chute('dia');
P.push({ id: 'top-categorias', tipo: 'top-categorias' });
CURIOSOS.forEach((c, i) => P.push({ id: 'curioso-' + i, tipo: 'curioso', n: i + 1, total: CURIOSOS.length, ...c }));
P.push({ id: 'erros-titulo', tipo: 'titulo', num: 7, faixa: 'escreveu errado', titulo: 'escreveu errado', sub: 'real ou inventado? vota no celular.' });
ERROS.forEach((e, i) => P.push({ id: 'erro-' + i, tipo: 'erro', bloco: 'escreveu errado', n: i + 1, total: ERROS.length, ...e, correta: e.real ? 'real' : 'inventado' }));
P.push({ id: 'einstein', tipo: 'einstein' });
P.push({ id: 'designers-titulo', tipo: 'titulo', faixa: 'os designers', titulo: 'os designers', sub: 'um prêmio pra cada.', logo: 'assets/titulos/jamba.jpg' });
CARDS.forEach((c, i) => P.push({ id: 'card-' + i, tipo: 'card', n: i + 1, total: CARDS.length, ...c }));

// fim
P.push({ id: 'placar', tipo: 'placar', narrador: 'ta ótimo, da pra melhorar.', kermit: true });
// o vencedor da noite: quem mais acertou (o felipe fica de fora)
P.push({ id: 'vencedor-titulo', tipo: 'titulo', faixa: 'o vencedor', titulo: 'quem mais conhece\no time?', encerramento: true });
[3, 2, 1].forEach((ate) => P.push({ id: 'podio-' + ate, tipo: 'podio', faixa: 'o vencedor', ate }));
P.push({ id: 'vencedor', tipo: 'vencedor', faixa: 'o vencedor', categoria: 'quem mais conhece o time', premio: 'skin exclusiva no NFB pra 2027', narrador: 'cobrar o felipe por gentileza' });
P.push({ id: 'obrigado', tipo: 'obrigado', faixa: 'mike awards 2026', linhas: ['Muito obrigado por esse ano.', 'Estamos voando!', '2027 vai ser foda...'] });
P.push({ id: 'fim', tipo: 'fimExperimental', confete: true, narrador: 'agora vão trocar presente que o mike tá de olho' });

export const ROTEIRO = P;
// música de fundo de cada abertura de dinâmica.
const MUSICAS = {
  capa: 'super-freaky', entrada: 'super-freaky',
  'cvnt-suspense': 'sequencia-cunt', 'chuva-cvnt': 'sequencia-cunt', 'premio-7': 'sequencia-cunt',
  'placar-1': 'wii', 'placar-2': 'wii', placar: 'wii',
  'temporada-1': 'mandinga', 'lacre-titulo': 'mandinga',
  'quemfez-titulo': 'caminho-do-bem',
  'queridinha-titulo': 'eu-sou-o-crime',
  'temporada-2': 'so-quero-dinheiro', 'verdade-titulo': 'so-quero-dinheiro',
  'premios-titulo': 'foguinho',
  'numeros-titulo': 'samurai',
  'designers-titulo': 'pericles',
  'vencedor-titulo': 'end-of-beginning',
  'erros-titulo': 'voyage',
};
// imagem de cada abertura de dinâmica
const IMG_TITULO = { 'numeros-titulo': 'numeros', 'vencedor-titulo': 'encerramento', 'chute-urgencias': 'fogo', 'curioso-1': 'espm','lacre-titulo': 'lacrou', 'quemfez-titulo': 'como-isso', 'cvnt-suspense': 'serviu', 'erros-titulo': 'portugues', 'queridinha-titulo': 'a-favorita', 'verdade-titulo': 'homem-aranha', 'premios-titulo': 'bom-dia'};
P.forEach((p) => { if (IMG_TITULO[p.id]) p.img = `assets/titulos/${IMG_TITULO[p.id]}.jpg`; });

// a música de uma abertura continua pelas telas da dinâmica, até a próxima abertura
let musicaAtual = null;
const arq = (n) => `assets/musica/${n}.m4a`;
P.forEach((p) => {
  if (p.tipo === 'titulo') musicaAtual = MUSICAS[p.id] ? arq(MUSICAS[p.id]) : null;
  if (p.tipo === 'placar') musicaAtual = null;
  if (['erro', 'einstein'].includes(p.tipo)) p.musica = arq('voyage'); // real ou inventado
  else if (p.tipo === 'chuva' && ['melhor dia do ano', 'comissão mais osso', 'comissão amorzinho'].includes(p.categoria)) p.musica = arq('quarta-cadeira');
  else if (p.musica0) p.musica = arq(p.musica0);
  else if (['top-categorias', 'curioso'].includes(p.tipo) || p.id === 'chute-dia') p.musica = arq('daisies');
  else if (p.tipo === 'premio' && ['atraso do ano', 'pontualidade do ano', 'item de decoração da sala mais carismático'].includes(p.categoria)) p.musica = arq('aerials');
  else if (MUSICAS[p.id] && p.tipo !== 'titulo') p.musica = arq(MUSICAS[p.id]); // música própria da tela (capa, placares, chuva)
  else if (musicaAtual) p.musica = musicaAtual;
});

export const FORA_DO_RANKING = ['felipe'];
export const VOTAVEIS = ['opcoes', 'quemfez', 'fato', 'premio', 'chute', 'erro'];
export const COM_RESPOSTA = ['opcoes', 'quemfez', 'fato', 'erro'];
export const normaliza = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
