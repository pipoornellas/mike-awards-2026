import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { realtime: { params: { eventsPerSecond: 20 } } });

export async function lerEstado() {
  const { data } = await sb.from('estado').select('*').eq('id', 1).single();
  return data;
}

export async function mudarEstado(campos) {
  await sb.from('estado').update({ ...campos, atualizado: new Date().toISOString() }).eq('id', 1);
}

export function ouvirEstado(cb) {
  return sb.channel('estado').on('postgres_changes', { event: '*', schema: 'public', table: 'estado' }, (p) => cb(p.new)).subscribe();
}

export async function lerVotos(passo) {
  const q = sb.from('votos').select('*');
  const { data } = passo ? await q.eq('passo', passo) : await q;
  return data || [];
}

export function ouvirVotos(cb) {
  return sb.channel('votos').on('postgres_changes', { event: '*', schema: 'public', table: 'votos' }, (p) => cb(p)).subscribe();
}

export async function votar(passo, pessoa, valor) {
  return sb.from('votos').upsert({ passo, pessoa, valor: String(valor), criado: new Date().toISOString() });
}

export async function zerarVotos(passo) {
  await sb.from('votos').delete().eq('passo', passo);
}

// canal da sala: presença (quem entrou) e figurinhas
export function sala(nome, { onPresenca, onFigurinha } = {}) {
  const ch = sb.channel('sala', { config: { presence: { key: nome || 'telao' }, broadcast: { self: false } } });
  ch.on('presence', { event: 'sync' }, () => onPresenca && onPresenca(Object.keys(ch.presenceState())));
  ch.on('broadcast', { event: 'figurinha' }, ({ payload }) => onFigurinha && onFigurinha(payload));
  ch.subscribe(async (s) => { if (s === 'SUBSCRIBED' && nome) await ch.track({ nome }); });
  return ch;
}

export const contar = (votos) => votos.reduce((m, v) => ((m[v.valor] = (m[v.valor] || 0) + 1), m), {});
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
