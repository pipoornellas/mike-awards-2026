# mike awards 2026

Site da apresentação: o telão roda no computador e cada pessoa vota pelo celular. Tudo é estático (HTML, CSS e JS), sem etapa de build, e o tempo real vem do Supabase.

- `index.html`: celular. É o endereço do QR code.
- `telao.html`: telão. Abra no computador ligado ao projetor.
- `js/roteiro.js`: a ordem das telas e todos os textos. Para mudar uma pergunta, um número ou a chuva de prêmios, edite só este arquivo.
- `js/config.js`: endereço e chave pública do Supabase.
- `setup.sql`: cria as tabelas no Supabase.

## Colocar no ar

1. **Supabase:** crie um projeto. Em *SQL Editor*, cole o conteúdo de `setup.sql` e rode.
2. Em *Project Settings › API*, copie a **Project URL** e a chave **anon public** para `js/config.js`.
3. **Vercel:** *Add New › Project*, importe este repositório, sem framework e sem comando de build. Publique.
4. Abra `https://SEU-SITE.vercel.app/telao.html` no computador e aperte `f` para tela cheia.

## Teclas do telão

| tecla | faz |
| --- | --- |
| → | avança. Em tela de votação, o primeiro → revela o resultado e o segundo vai para a próxima tela |
| ← | tela anterior |
| espaço | revela o resultado / volta para a votação |
| z | zera os votos da tela atual (para ensaio) |
| f | tela cheia |
| h | mostra ou esconde a ajuda |
| 1–9, 0 | o apresentador (felipe) vota: opções na ordem; pessoas: 1 felipe, 2 bea, 3 brunão, 4 gabi mattar, 5 isa, 6 gabi nacif, 7 rafa, 8 jp, 9 pedro, 0 nena |
| r / i | voto em real / inventado |
| v | digita o chute ou a resposta de texto |

## Antes do evento

- Ensaie com 2 ou 3 celulares e depois zere os votos de cada tela com `z`, ou rode `delete from votos;` no SQL Editor.
- Preencha o top 3 da chuva de prêmios em `CHUVA`, no `js/roteiro.js`, quando tiver as respostas do formulário.
- O plano grátis do Supabase pausa o projeto depois de 7 dias sem uso. Abra o site um dia antes para acordá-lo.
