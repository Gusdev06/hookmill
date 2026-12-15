// 13/11: reproduz o planejamento das prévias de um lote de PRODUÇÃO (só leitura no banco) pelo transporte Kie, com as
// mesmas opções do SEMANTIC_PLANNER, e mostra por que cada candidata saiu. Custo: 1 chamada paga na Kie (~US$ 0,50).
// Rodar (de api/): npx ts-node -T src/dev/previas-f09-prova.ts <batchId> [resposta-salva.json  ← revalida sem pagar]
import { readFileSync, writeFileSync } from 'node:fs';
import { PrismaClient } from '@prisma/client';
import { buildLlmTransport } from '../integracoes/claude/transporte-kie';
import { previewsCall, validateSemanticPlanV2, producibleProblemsV2, evidenceOf } from '../integracoes/claude/semantic-v2';
import { semanticContext } from '../variacao-ia/contexto';
import { aiPreviewsOf, AI_PREVIEW_CANDIDATES } from '../templates-ai/contract';

const envOf = (p: string) => {
  const e: Record<string, string> = {};
  for (const l of readFileSync(p, 'utf8').split('\n')) { const m = l.match(/^([A-Z_]+)=([^#\n]*)/); if (m) e[m[1]] = m[2].trim().replace(/^"|"$/g, ''); }
  return e;
};
const kie = envOf('../../maquina-anuncios-wt-previas/api/.env');
const prod = envOf('../.infra/env-producao-2026-10-28.env');

(async () => {
  const batchId = process.argv[2];
  const url = new URL(prod.DIRECT_URL);
  if (url.hostname !== 'aws-0-us-east-1.pooler.supabase.com' || url.searchParams.get('schema') !== 'hookmill') throw new Error('destino inesperado');
  const db = new PrismaClient({ datasources: { db: { url: url.toString() } } });
  try {
    const b = await db.variationBatch.findUniqueOrThrow({ where: { id: batchId }, include: { champion: { include: { offer: true, teardown: true } } } });
    const a = aiPreviewsOf(b.settings)!;
    const u = b.createdById ? await db.user.findUnique({ where: { id: b.createdById }, select: { uiLocale: true } }) : null;
    const uiLocale = u?.uiLocale === 'PT_BR' ? 'pt-BR' : 'en';
    const ctx = semanticContext(b.champion as never, { championId: b.championId, requestId: a.requestId, focus: 'FORMAT', instructions: '', formatIds: [a.format] } as never) as never;
    const req = { format: a.format, count: AI_PREVIEW_CANDIDATES, uiLocale };
    const env = { ...kie, CLAUDE_PROVIDER: 'kie' } as Record<string, string>;
    const model = 'claude-opus-5-5';
    const t = buildLlmTransport((k) => env[k], { model, effort: 'medium', fallbacks: false, maxRetries: 0, timeoutMs: 120000 })!;
    console.log('formato', a.format, 'uiLocale', uiLocale, 'fatos', (ctx as { facts: { id: string }[] }).facts.map((f) => f.id).join(','));
    const t0 = Date.now();
    const salvo = process.argv[3];
    const r = salvo ? { text: readFileSync(salvo, 'utf8'), stopReason: 'end_turn', usage: [] } : await t.run(previewsCall(ctx, req));
    console.log('resposta', Date.now() - t0, 'ms', 'stop', r.stopReason, 'usage', JSON.stringify(r.usage));
    if (!salvo) writeFileSync(`/private/tmp/claude-501/-Users-gustagoat-Documents-AIS-OS-projects-maquina-anuncios/cb30c1a1-76ba-44fe-91c5-1892ae7dd639/scratchpad/previas-${batchId}.json`, r.text);
    const raw = JSON.parse(r.text);
    const plan = validateSemanticPlanV2(raw, ctx, req, 'live', 0);
    console.log('candidatas no JSON', raw.variations?.length, '| válidas', plan.variations.length, '| descartadas', JSON.stringify(plan.rejected));
    for (const v of plan.variations) console.log(' produzível?', v.title, JSON.stringify(producibleProblemsV2(v, { format: a.format, accepted: [], evidence: evidenceOf(ctx) })));
  } catch (e) {
    const x = e as { code?: string; message: string };
    console.log('FALHOU', x.code, x.message);
  } finally { await db.$disconnect(); }
})();
