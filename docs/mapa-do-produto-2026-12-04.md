# HookMill — mapa do produto (04/12/2026)

**Estado deste documento:** destinos e ordem das fases APROVADOS pelo Gusta em 04/12/2026. A aprovação é do plano; código só entra fase a fase, com contrato e liberação. Nenhum código foi alterado.

**De onde vem:** pesquisa `reports/Catálogo de variações do campeão.md` (04/12), pesquisa no X colada pelo Gusta (04/12) e inventário do código feito pelo tech lead em 04/12, lendo a `main` em `a19e3d3` e o banco local. O estado de produção (flags do EasyPanel e status dos templates no banco) não foi verificado.

## 1. Promessa

> Suba o anúncio que já vende. O HookMill diz o que variar e entrega o lote pronto para testar.

- **Para quem:** dono de oferta que já roda vídeo na Meta e tem pelo menos um anúncio vencedor (decisão de 04/12). Agência fica para uma segunda fase.
- **Dois modos, um produto:**
  - **Com IA generativa:** para quem já faz criativo com IA. Todos os motores ligados.
  - **Sem IA generativa:** para empresa com pessoa real. Só edição da gravação e roteiro de regravação. A IA trabalha nos bastidores (ler, escrever, legendar) e nunca fabrica o que o espectador vê.
- **O que nos diferencia:** dizer qual variação fazer e mostrar o que mudou em cada peça. Os concorrentes mapeados vendem volume.

## 2. Os motores

Cinco motores de variação e duas camadas em volta. A ordem é do mais barato ao mais caro.

| # | Motor | O que entrega | IA generativa |
|---|---|---|---|
| 1 | Edição | Cortes, reordenação, abertura fria, end card, mashup | Não |
| 2 | Abertura | Ganchos novos com primeiro frame e texto na tela | Opcional |
| 3 | Moldes | A mesma gravação em outro formato de tela | Não |
| 4 | Pessoa e cena | Outro rosto, cenário e persona, mesmo roteiro | Sim, ou regravação |
| 5 | Ângulo | Roteiro novo na estrutura do campeão | Sim, ou regravação |
| A | Diagnóstico | Qual motor usar, pela métrica da conta | Não |
| B | Diversidade | Semáforo do lote e etiqueta "o que mudou" | Não |

## 3. Destino de cada coisa que já existe

Destinos: **fica** (já funciona), **expor** (pronto, falta ligar e conferir), **termina** (pela metade), **refaz** (existe, mas no lugar errado), **sai**.

| Item no código | Motor | Estado hoje | Destino recomendado |
|---|---|---|---|
| 18 molduras (`FRAME`) | 3 | Funciona | **Fica.** Revisar contra as regras de botão e notificação falsos antes de criar moldes novos |
| Headline (`HEADLINE`) | 2 | Funciona | **Fica.** Passa a ser parte do motor Abertura |
| Barra de busca (`NATIVE_SEARCH`) | 2 | Funciona | **Fica** |
| Estático com IA (`STATIC`) | 3 | Funciona | **Fica.** Acrescentar um estático sem IA (frame do vídeo e texto) para o modo sem IA generativa |
| Cortes 15 s e 20 s (`CUT`) | 1 | Pronto, escondido no catálogo local | **Expor** |
| Abertura fria, end card, cartão de avaliação | 1 | Pronto, escondido | **Expor** |
| Chat DM, pessoa com motion | 3 | Atrás da flag `ITERATE_TEMPLATES`, sem teste de vídeo | **Termina** e expõe |
| Versus e lista de valor (`LIST_OVERLAY`) | 3 | Rascunho | **Termina** |
| Etiqueta por peça (`change`, `code`, `variationCode`) | B | Existe no banco | **Fica.** Mostrar na interface |
| Rosto novo (`SWAP_AVATAR`) | 4 | Fluxo manual completo, sem link desde 31/10 | **Refaz** como tipo do tronco único, reaproveitando rostos, voz e lipsync |
| Gancho falado novo (`NEW_HOOKS`) | 2 | Mesmo fluxo manual, sem link | **Refaz** como tipo do tronco único |
| Módulo do fluxo manual (`variacoes`) | — | Duplicata do tronco | **Sai** depois da migração dos dois itens acima |
| Roteiros em texto (`/ai-variations`) | 5 | Só gera texto | **Refaz** como o planejador do motor Ângulo |
| Vídeo com apresentador de IA (`AI_VIDEO`) | fora | Pronto, atrás de flag | **Segunda fase** (decisão de 04/12). Segue atrás da flag |
| Criativo do zero (`/creatives/new`) | fora | Funciona | **Decisão do Gusta.** Não cabe na promessa nova; recomendo tirar da navegação e manter o código |
| `HOOK_TEXT`, `STORY`, `SPLIT_LP` | — | Aposentados, só rendem lote antigo | **Sai**, depois de conferir os lotes antigos em produção |
| `COPY_NEW`, `REMIX_EDIT`, 5 templates "em breve" | — | Só o nome | **Sai.** Voltam com o motor certo quando existir |

## 4. O que não existe e entra

| Novo | Motor | Por quê |
|---|---|---|
| Chave "sem IA generativa" por workspace ou lote | — | Atende empresa com pessoa real; filtra pelo que cada tipo exige |
| Roteiro de regravação | 2, 4, 5 | O HookMill escreve o que gravar e monta depois. É o que tira o modo sem IA do teto |
| Primeiro frame novo | 2 | A mudança de abertura que os gestores dizem contar para a Meta |
| Mashup | 1 | Gancho de um vencedor com o corpo de outro; edição pura |
| Semáforo de diversidade | B | Hoje "diversidade" é só contagem de tipo; nada mede se as peças se parecem |
| Sugestão pela métrica | A | Os dados da Meta já são coletados e não voltam para o plano |

## 5. Ordem proposta

Uma fase por vez. Cada fase tem contrato, teste e o Gusta vendo funcionar antes da próxima.

| Fase | O que entra | Por que nessa ordem |
|---|---|---|
| 0. Arrumar a casa | Um registro único de tipos (hoje são quatro lugares), flags alinhadas entre API e site, saída dos aposentados, revisão de política dos moldes | Sem isso cada tipo novo custa o dobro |
| 1. Ligar o que está pronto | Itens "expor" e "termina", etiqueta visível, chave sem IA, semáforo simples por assinatura | Triplica o catálogo sem motor novo |
| 2. Abertura | Gancho e primeiro frame, mashup, roteiro de regravação | A iteração mais pedida do mercado |
| 3. Inteligência | Similaridade de imagem no semáforo, sugestão pela métrica | É o diferencial; depende de lotes reais rodando |
| 4. Pessoa, cena e ângulo | Motores 4 e 5 com IA, começando por um teste de modelos | Mais caro e de maior risco de qualidade |

## 6. Decisões em aberto (do Gusta)

1. ~~Público principal~~: dono de oferta; agência na segunda fase (04/12).
2. ~~Vídeo com apresentador de IA~~: segunda fase (04/12). Criativo do zero: fica no produto ou sai da navegação, ainda sem resposta.
3. Preço e planos: não há pagamento no código; a liberação de conta paga é manual.
4. Um lote real para olhar a coluna "Creative diversity" e saber se os moldes contam como anúncio novo.

## 7. O que não foi verificado

- Flags e status dos templates em produção.
- Se o fluxo manual (rosto e gancho novos) ainda roda de ponta a ponta; há testes, que não foram executados.
- Quase toda a evidência de mercado é opinião de agência ou dado de fornecedor. A Meta não publica regra de similaridade.

## Atualização 05/12/2026

- **Mashup só com dois ou mais vídeos na conta** (enviados pela pessoa ou variações geradas por ela). Fora do onboarding, que recebe um criativo só.
- **Validação antes de construir:** cada variação é testada na operação do Gusta e só entra no produto depois de rodar na Meta com resultado. Lote da rodada 1: `projects/mentoria-spy/criativos/variacoes-gl3-2026-12-05/`.
