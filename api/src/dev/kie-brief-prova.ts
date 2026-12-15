// 12/11: reproduz a leitura da oferta (BRIEF_SCHEMA + imagem) pelo transporte Kie. Rodar: npx ts-node -T src/dev/kie-brief-prova.ts <img.jpg>
import { readFileSync } from 'node:fs';
import { buildLlmTransport } from '../integracoes/claude/transporte-kie';
import { BRIEF_SCHEMA, BRIEF_SYSTEM } from '../integracoes/claude/prompts';
import { parseBriefFull } from '../integracoes/claude/validacao';
const env: Record<string, string> = {};
for (const l of readFileSync('../../maquina-anuncios-wt-previas/api/.env', 'utf8').split('\n')) { const m = l.match(/^([A-Z_]+)=([^#\n]*)/); if (m) env[m[1]] = m[2].trim(); }
(async () => {
  const t = buildLlmTransport((k) => env[k], { model: 'claude-opus-5-5', effort: 'medium', fallbacks: true, maxRetries: 0 })!;
  const t0 = Date.now();
  try {
    const r = await t.run({ system: BRIEF_SYSTEM, user: 'Main page: https://exemplo.com — Curso Renda Extra com IA, R$ 97, acesso vitalício, garantia de 7 dias. Para iniciantes que querem ganhar dinheiro com IA no fim de semana.', schema: BRIEF_SCHEMA, maxTokens: 16000,
      images: process.argv.slice(2).map((f, i) => ({ mediaType: 'image/jpeg' as const, data: readFileSync(f).toString('base64'), caption: 'Image ' + (i + 1) })) });
    console.log('OK', Date.now() - t0, 'ms', r.usage[0].model, r.text.slice(0, 300));
    JSON.parse(r.text); console.log('JSON válido'); try { parseBriefFull(r.text); console.log('VALIDAÇÃO OK'); } catch (v: any) { console.log('VALIDAÇÃO FALHOU:', v.code, v.message, String(JSON.stringify(v.details ?? null)).slice(0, 600)); }
  } catch (e: any) { console.log('FALHOU', Date.now() - t0, 'ms', e.code, e.message, String(JSON.stringify(e.details ?? null)).slice(0, 800), String(e.stack).slice(0, 300)); }
})();
