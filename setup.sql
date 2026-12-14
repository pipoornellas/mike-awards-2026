-- mike awards 2026: rode isto uma vez no SQL Editor do Supabase.

create table if not exists estado (
  id int primary key default 1,
  passo int not null default 0,
  fase text not null default 'aberto',      -- 'aberto' (votação liberada) ou 'revelado'
  aberto_em timestamptz default now(),
  extra jsonb default '{}'::jsonb,           -- ex.: vencedor do prêmio, para a sala acesa
  atualizado timestamptz default now()
);
insert into estado (id) values (1) on conflict (id) do nothing;

create table if not exists votos (
  passo text not null,      -- id do passo do roteiro (ex.: 'lacre', 'qf-bea')
  pessoa text not null,     -- quem votou (slug do nome)
  valor text not null,      -- a resposta
  criado timestamptz default now(),
  primary key (passo, pessoa)
);

alter table estado enable row level security;
alter table votos enable row level security;

-- evento interno, sem login: qualquer um com o link lê e vota.
drop policy if exists "ler estado" on estado;
drop policy if exists "mudar estado" on estado;
create policy "ler estado" on estado for select using (true);
create policy "mudar estado" on estado for update using (true);

drop policy if exists "ler votos" on votos;
drop policy if exists "votar" on votos;
drop policy if exists "trocar voto" on votos;
drop policy if exists "zerar votos" on votos;
create policy "ler votos" on votos for select using (true);
create policy "votar" on votos for insert with check (true);
create policy "trocar voto" on votos for update using (true);
create policy "zerar votos" on votos for delete using (true);

-- projetos novos do Supabase não dão acesso automático ao papel público
grant usage on schema public to anon, authenticated;
grant select, update on public.estado to anon, authenticated;
grant select, insert, update, delete on public.votos to anon, authenticated;

-- tempo real nas duas tabelas
alter publication supabase_realtime add table estado;
alter publication supabase_realtime add table votos;
