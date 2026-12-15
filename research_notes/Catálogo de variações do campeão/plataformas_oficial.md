# Guidance oficial Meta e TikTok sobre variação, diversidade e fadiga criativa (delta vs. nota de 12/10/2026)

Pesquisa de 04/12/2026. Complementa `research_notes/Variações de criativos campeões/andromeda_diversidade.md`, sem repetir. Esta rodada teve poucas buscas (~16 chamadas). Vários sites bloquearam o fetch (403): Search Engine Land, Triple Whale. O texto da Central de Ajuda da Meta sobre Creative diversity não foi localizado. Marcas: [OFICIAL] = Meta/TikTok; [VENDOR] = dado do próprio vendor de ferramenta; [3o] = terceiro.

## 1. O que a Meta diz oficialmente sobre anúncios "distintos" vs. agrupados como quase-duplicatas

### Takeaway
Nada novo e oficial com números apareceu depois da nota de outubro. A Meta continua sem publicar limiar de similaridade nem o termo "Entity ID". O que mudou é que a coluna "Creative diversity" (lançada em 26/08/2026 segundo terceiros) já tem cobertura que a descreve como medida de "visual and structural sameness", e praticantes relatam notas Low mesmo em contas que eles julgavam diversas. Os números "60%" e "40%" de similaridade seguem sem origem na Meta.

### Cited Findings
- [3o] Busca de 04/12/2026 não encontrou página oficial da Meta para a coluna Creative diversity. As fontes são blogs de agência, com detalhes conflitantes. Search Engine Land diz que a coluna fica em Columns > Customize columns e avalia a variedade de criativos em campanhas/conjuntos para identificar quando ficam "too visually similar"; a autora relata que contas que ela considerava de alta diversidade receberam Low — [Search Engine Land (fetch bloqueado, só snippet de busca)](https://searchengineland.com/meta-ads-creative-diversity-485751)
- [3o] A Billo diz que o score mede "visual and structural sameness rather than how many ads you have live" — [Billo](https://billo.app/blog/creative-diversity/). A Common Thread diz que o mecanismo por baixo agrupa anúncios quase idênticos numa entidade, o que afeta alcance, e que a nota foi lançada em 26/08/2026 — [Common Thread](https://commonthreadco.com/blogs/coachs-corner/metas-new-creative-diversity-score-is-live-in-ads-manager-what-ecommerce-brands-must-act-on-now)
- [3o] Um guia de terceiros afirma não ter achado "creative similarity score" nem "entity ID" na documentação da Meta; outra fonte diz que a Meta "confirmou" supressão de retrieval acima de 60% de similaridade, enquanto uma terceira atribui os 60% a dados da admetrics.io. Os 60% não estão estabelecidos como número da Meta — [PPC Land](https://ppc.land/andromeda/); [Clutch](https://clutch.co/resources/meta-andromeda-update-2026)
- [OFICIAL] Blog de engenharia de 2025 sobre Andromeda existe em [engineering.fb.com/2025/ads/meta-andromeda-advantage-automation](https://engineering.fb.com/2025/ads/meta-andromeda-advantage-automation/), mas não consegui lê-lo nesta rodada, então não afirmo seu conteúdo. A versão de 2024 está resumida na nota de outubro.
- [OFICIAL] Em 06/10/2026 (Advertising Week NY), a cobertura da Meta não menciona creative diversity nem rotulagem de IA; as únicas variações citadas são "generate new video concepts and variations" no Ads Creative Studio — [Social Media Today, 06/10/2026](https://www.socialmediatoday.com/news/meta-introduces-new-ai-powered-tools-at-ad-week-2026/832288/)

### Inferences
- O consenso de quem mede (visual + estrutural) bate com a nota de outubro: o primeiro frame/aparência pesa mais do que o texto. Ainda é inferência, sem número oficial.

### Gaps
- Nenhum documento oficial com limiar, nenhum teste controlado. Texto da Central de Ajuda da Meta sobre Creative diversity não foi lido (a nota de outubro também não o leu).

## 2. Números sobre diversidade, fadiga, duração, primeiros 3s, som, 9:16, legendas

### Takeaway
Os únicos números oficiais utilizáveis são os de estrutura já registrados (≥20 anúncios, 20-30% do budget em teste). O TikTok oficial dá a regra do gancho: proposta em 3s ou gancho nos 6 primeiros segundos. Para hit rate e formatos, o dado em larga escala é da Motion (vendor), que não separa iteração de conceito novo.

### Cited Findings
- [OFICIAL] TikTok: "prioritize your hook in the first 6 seconds" nas melhores práticas de performance ads; outra versão do guia fala em introduzir a proposta de conteúdo "in the first 3 seconds"; o SMB Creative Playbook enquadra a abertura como 3-6 s — [TikTok Ads Help](https://ads.tiktok.com/resources/help/article/creative-best-practices?lang=en); [SMB Creative Playbook](https://www.tiktok.com/business/library/SMB_Creative_Playbook_External.pdf) (conteúdo vindo de resumo de busca, não li o PDF)
- [OFICIAL] TikTok, pesquisa de efetividade: fadiga é audiência supersaturada, com perda de atenção e sentimento; "high frequency cannot save poorly performing ads" (paráfrase do resumo de busca) — [TikTok for Business, creative effectiveness](https://ads.tiktok.com/business/en-US/blog/creative-effectiveness)
- [OFICIAL] TikTok mantém 3-5 criativos por ad group e 3-5 ad groups por campanha, sem frequência numérica de refresh; busca de 04/12 não achou limiar de frequência oficial — [TikTok Ads Help](https://ads.tiktok.com/help/article/creative-best-practices?lang=en)
- [VENDOR] Motion Creative Benchmarks 2026 (Meta, 578.750 criativos, 6.015 contas, US$ 1,29 bi): vencedor = gasta ≥10x a mediana da conta e ≥US$ 500; hit rate geral ~5%; por tier de ~3,8% (Micro, <US$10k/mês) a ~8,2% (Enterprise, US$1M+/mês); ~metade dos anúncios recebe pouco ou nenhum gasto; ~6% dos anúncios de uma conta capturam a maioria do gasto; 4 anúncios/semana = ~0,2 vencedores/semana, 18/semana = ~0,9 — [Motion/Runneth: winners are rare](https://runneth.com/library/research/creative-benchmarks-2026/winners-are-rare). (Outra página da mesma Motion mostra 4,0% a 8,8%; os números divergem entre páginas, citar como "~4% a ~8-9%".) — [Motion Thumbstop Pulse](https://motionapp.com/thumbstop-pulse/creative-benchmarks-2026)
- [VENDOR] Tipos de asset por hit rate: Text only em 1º; UGC 4º; High production 5º por hit rate mas 10º por spend use; Animation 14º; Carousel último (15º) em hit rate e spend use; faixa de hit rate nesse grupo ~4-12% — [Motion: top asset types](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types)
- [VENDOR] Motion, 500k de gasto em Meta: formatos por hit rate: Unboxing 9,83%, Offer-first banner 8,68%, Demo 8,11%, Montage 7,02%, Testimonial 6,57%; hooks: Newness 11,37%, Sale announcement 11,35%, Price anchor 10,89%, Urgency 9,73%, Bold claim 7,19% ("Bold claims ... ranked surprisingly low on spend use") — [Motion talk](https://runneth.com/library/talk/we-analyzed-500k-in-meta-ads-to-find-hooks-formats-that-always-win/)

### Inferences
- Com hit rate ~5%, N variações do mesmo conceito não são N tentativas independentes. Se o sistema as agrupa, a conta da Motion (vencedores = volume x hit rate) superestima o ganho de gerar variações baratas.
- Para um catálogo de variações a partir de um campeão: carrossel aparece como o pior tipo de asset em hit rate (15º/15º), então não priorizar "campeão → carrossel" sem teste próprio.

### Gaps
- Não achei dados oficiais para: duração ideal de vídeo, sound-on, legendas, 9:16 vs outras proporções (a página da Motion não os cobre). Motion não publicou, nas páginas lidas, hit rate de iteração vs. conceito novo (só menciona testing velocity por tipo como métrica). Triple Whale, Northbeam, Varos, Haus, Recast, AppsFlyer e Pilothouse: não consegui ler (Triple Whale 403; os demais não buscados por limite de chamadas). Fica como lacuna.

## 3. O que mudou entre outubro e dezembro de 2026

### Takeaway
Ad Week NY (06/10/2026): image-to-video no Advantage+ creative passa a "generally available" e o Ads Creative Studio abre para mais anunciantes e gera "new video concepts and variations". Isso baixa o custo de gerar variações, mas a Meta não diz que elas contam como diversas. Rotulagem de IA: desde 01/06/2026 a Meta detecta mídia criada com IA de terceiros. Não achei anúncio específico de novembro/dezembro de 2026.

### Cited Findings
- [OFICIAL] Advantage+ creative gera vídeo a partir de ativos estáticos, "now generally available"; Ads Creative Studio expande a mais anunciantes; gera "new video concepts and variations" e permite editar hooks, áudio, duração do clipe, texto sobreposto, legendas e cena final; vídeo de catálogo (beta); o assistente de negócios promete agentic creative — [Social Media Today, 06/10/2026](https://www.socialmediatoday.com/news/meta-introduces-new-ai-powered-tools-at-ad-week-2026/832288/); texto original da Meta em português — [Meta Brasil, 10/2026](https://about.fb.com/br/news/2026/10/advertising-week-new-york-2026-novas-capacidades-de-ia-para-guiar-campanhas-e-alcancar-clientes/amp/)
- [OFICIAL] Números da Meta nesse post: anunciantes que seguem as recomendações do assistente teriam "5% more conversions" ao mesmo custo por conversão; mais de 60% do tempo em Facebook e Instagram é de vídeo — [Meta Brasil, 10/2026](https://about.fb.com/br/news/2026/10/advertising-week-new-york-2026-novas-capacidades-de-ia-para-guiar-campanhas-e-alcancar-clientes/amp/)
- [OFICIAL] Rotulagem: "AI info" em imagens de anúncio criadas ou significativamente editadas com features de IA generativa da Meta (exemplos: geração de fundo e de imagem); para humanos fotorrealistas gerados por IA o rótulo aparece ao lado de "Sponsored"; a partir de 01/06/2026 a Meta usa detecção automática para mídia criada ou editada com IA de terceiros, com rótulo em "About this ad"; edições menores como resize ou correção de cor não geram rótulo — [Meta Help Center](https://www.meta.com/en-gb/help/artificial-intelligence/355108217670024/) (conteúdo via resumo de busca; fetch da página só devolveu o título); anúncio original de 02/2025 — [Meta Newsroom](https://about.fb.com/news/2025/02/gen-ai-transparency-metas-ads-products/)
- [3o, não verificado] Segwise lista 20/11/2026 como data de novos Commercial Terms e Self-serve Ad Terms, que regem as ferramentas de IA generativa — [Segwise](https://segwise.ai/blog/meta-ads-updates)
- [OFICIAL] TikTok: Symphony Automation (Recommended Creatives + Automatic Enhancements) roda no Ads Manager para campanhas Smart+, com "Combat creative fatigue with fresh content throughout delivery" como benefício; página oficial citada de junho/2026 descreve Symphony com vídeo/imagem, avatares, dublagem, Creative Studio, Automation, API e Symphony Agent — [TikTok Symphony Automation](https://ads.tiktok.com/business/en/blog/symphony-automation); [Symphony overview](https://ads.tiktok.com/business/en-US/blog/tiktok-symphony-ai-creative-suite)
- [3o] Lançamento global do Symphony em 13/05/2026 (TikTok World), Custom Avatars e Video Reference em rollout, release completo esperado no 3T/2026; não confirmado em fonte oficial — [Coinis](https://coinis.com/blog/tiktok-smart-plus-symphony-creative-fatigue-product-url)
- [VENDOR/OFICIAL] O Smart+ Playbook do TikTok cita ganhos de produtividade e performance, mas de estudos internos em beta e meta-análise, ou seja, dado do próprio vendor — [TikTok Smart+ Playbook](https://ads.tiktok.com/business/library/TikTok_Smart_Plus_Playbook.pdf)

### Inferences
- Variações automáticas da própria Meta (fundo, imagem, image-to-video) são o caminho que a plataforma incentiva; nada indica penalidade por similaridade nelas, mas também nada indica que elas contam como diversidade.
- O rótulo "AI info" aplica-se a mídia de terceiros detectada. Para um gerador de variações (HookMill), assuma que humanos gerados por IA terão rótulo visível junto a "Sponsored" (risco de CTR, sem dado público).

### Gaps
- Nenhuma evidência de "similarity penalty" oficial anunciada em out-dez/2026. Nenhum anúncio datado de novembro ou dezembro foi encontrado. Não confirmei políticas de TikTok sobre rotulagem de IA nesta rodada.

## 4. Formatos derivados do vencedor, localização e dublagem

### Takeaway
As ferramentas oficiais (image-to-video, estático animado, expansão de imagem, dublagem/tradução e refresh de música no Automatic Enhancement do TikTok) existem para derivar formatos, mas só há evidência de hit rate para tipos de asset (Motion), não para "derivados de um campeão".

### Cited Findings
- [OFICIAL] TikTok Automatic Enhancement cobre qualidade de vídeo/imagem, refresh de música, tradução/dublagem e resize — [TikTok Creative Center](https://ads.tiktok.com/creative/creativeCenter/tools/automation) (já na nota de outubro)
- [OFICIAL] Meta, Ads Creative Studio: edição de hooks, áudio, duração, texto e legendas; image-to-video e vídeo de catálogo — [Meta Brasil, 10/2026](https://about.fb.com/br/news/2026/10/advertising-week-new-york-2026-novas-capacidades-de-ia-para-guiar-campanhas-e-alcancar-clientes/amp/)
- [VENDOR] Carrossel é o último tipo de asset em hit rate e em spend use na amostra da Motion; Animation é 14º — [Motion: top asset types](https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types)
- [3o] Alternativa não oficial para fadiga no TikTok: manter corpo e CTA e trocar só o hook; não é guidance do TikTok — resumo de busca de blog de terceiros (sem URL confirmada)

### Inferences
- Faz sentido tratar derivados de formato (estático, carrossel) como testes de baixo custo, não como substitutos de conceito novo.

### Gaps
- Sem dado oficial sobre dublagem/localização como fonte de diversidade, nem sobre Reels vs Feed vs Stories por criativo derivado, nem sobre Partnership ads (o post de Ad Week não os cita). Não achei dados de Spark Ads com variações de criador nesta rodada.
