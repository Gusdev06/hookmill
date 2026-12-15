# Onboarding do Fastlane (app.usefastlane.ai), capturado em 04/12/2026

Referência para o onboarding do HookMill. 17 capturas que o Gusta tirou no Mac em 04/12/2026, das 17h26 às 17h31, testando com o site teacherstudio.com.br, com a Meta não conectada. A interface mistura inglês com português, porque é traduzida em parte.
O fluxo vai do site até a tela de planos (paywall). Entre a tela 10 e a 11 pode haver passos de "Your brand" que não foram capturados.

## Estrutura
- Barra de progresso no topo com 4 fases: **You → Your brand → The plan → First campaign**. Depois da 1ª fase, ela vira **You → Your ads → Your brand → First ads**, porque a resposta "Yes, veiculo anúncios" muda o caminho.
- Mascote "Senna", um capacete, fala em 1ª pessoa ("I'll find your ads…").
- Uma pergunta por tela, centralizada, com o fundo pontilhado claro.
- Todas as opções têm número e aceitam o teclado ("You can also type a number to pick"); Enter continua; "Back" fica embaixo.
- **A leitura do site roda em background enquanto o usuário responde** ("Analisar seu site leva cerca de um minuto. Enquanto isso, algumas perguntas rápidas"). Um chip no topo mostra "teacherstudio.com.br · Reading · step 3 of 5", com os botões Details e Change, e no fim vira "✓ 1 page · 1 product".

## Telas
| # | Arquivo | Pergunta | Opções / detalhe |
|---|---|---|---|
| 1 | `01-site.png` | What's your website? | URL + "Read my site"; "No website? Start without one". Aceita site, página de loja de app ou nada |
| 2 | `02-nome.png` | What's your first name? | "Got it, I'm reading it now." (a leitura do site já começou) |
| 3 | `03-funcao.png` | Qual é a sua função? (1 de 6) | Founder, Social Media Manager, Marketing Manager, Agency Owner, Freelancer, Product Manager, Content Creator, Growth Manager, Other |
| 4 | `04-para-quem-vende.png` | Para quem você vende? (2 de 6) | Consumers (C), Businesses (B), Both (C+B), em cards com descrição |
| 5 | `05-objetivos.png` | Quais são seus objetivos? (3 de 6) | Até 3; o 1º é o principal. Get sales, Get leads, More bookings, Grow following, Launch something new, Build brand awareness, More creative diversity, More creative volume, Save time on marketing, Improve CPM |
| 6 | `06-como-conheceu.png` | Como você ficou sabendo da gente? (4 de 6) | Múltipla: X, LinkedIn, YouTube, TikTok, Instagram, Facebook, Podcast, Newsletter, Google, Reddit, "Saw a post made with Fastlane", ChatGPT, Claude, Gemini, Friend/Referral, Other |
| 7 | `07-veicula-anuncios.png` | Você veicula anúncios hoje? (5 de 6) | Yes: "I'll find your ads and learn from what works" / No: "We'll start from your brand and your competitors" |
| 8 | `08-gasto-mensal.png` | Quanto você gasta com anúncios por mês? (6 de 6) | Em US$, somando as plataformas: de $0–500 até $1M+, em 8 faixas. "A partir de $100k por mês, nossa equipe configura tudo para você manualmente" |
| 9 | `09-conectar-meta.png` | Conecte seu portfólio de anúncios | Prévia borrada do relatório ("Sample"): Your ads by return (12 meses), How you grow today, Where the gaps are (Static/Video/UGC), Your money. Modal "Read your Meta ads" → Connect Meta ads; "Google Ads coming soon"; "Carry on without Meta for now" |
| 10 | `10-arquivos-da-marca.png` | Adicione os arquivos da sua brand | Arquivos ou texto colado. Fotos até 30 MB, vídeos MP4/MOV de até 3 min, até 20 itens/200 MB, PDFs até 20 MB/200 páginas (ele lê e você escolhe as linhas). Lateral "What to add": Brand assets, Legal requirements, Product claims, Do's and don'ts. Continue / Skip for now |
| 11 | `11-concorrentes.png` | Esses são seus concorrentes? | A IA achou 12 concorrentes brasileiros, em cards com logo, domínio e 1 frase sobre cada (SetClass, Profeu, MyHorus, Teach Space...). ✓/✕ em cada; no máximo 12 ("Drop one to add another"); Confirm 12 / Skip for now |
| 12 | `12-raio-x-concorrentes.png` | "Your rivals ran 27+ ads in the last 6 months. Yours start today." | Painel: ranking de anúncios por concorrente nos últimos 6 meses (Teach Space 27), "você: no ads in 6 months, your first ads are next", Your money e Your ads vazios (sem Meta), "Your niche" com o mix Video 100% / Static 0% e "Next: 3 free ads" com miniaturas sendo geradas ("Net new", "Making"). "We make two net new creatives and one market defining creative" |
| 13 | `13-anuncio-1-estatico-pergunta.png` | Your three ads (0 de 3 revisados) | Estático amarelo no formato "Pergunte ao [marca]": pergunta da dor + resposta grande "Pode. Mas o histórico não guia a próxima atividade." + linha do produto. Marca d'água "Made using Fastlane · fastlane.ai/made". Botões Skip / Improve / Edit / Keep |
| 14 | `14-anuncio-2-camiseta.png` | Your three ads (1 de 3) | Foto com IA: pessoa de costas, com uma camiseta amarela que traz a frase "Eu ainda confiro cada tarefa. Teacher Studio. Eu reviso antes de enviar." Mesma marca d'água |
| 15 | `15-anuncio-3-chatgpt.png` | Your three ads (2 de 3) | Estático imitando uma conversa no ChatGPT: a pergunta do cliente e a resposta vendendo o produto, com o preço "No plano anual, fica R$ 330 por mês". Mesma marca d'água |
| 16 | `16-escolher-formato-video.png` | Now make a video ad | "Choose one format to start, or skip for now". 9 formatos com prévia tocando: Notes Green Screen (você fala sobre uma lista do Notas), Baby Podcast, Netflix Documentary, Replying to Comment, Ask Me a Question, Claymation, Street Interview, Podcast. "99+ more formats, video and static, unlock in Fastlane" |
| 17 | `17-planos.png` | Pick a plan to make your Ask Me a Question ad | Mensal/Anual (2 meses grátis). **Growth US$ 79/mês**: 2.000 créditos ≈ 166 estáticos ou 8 vídeos, Analytics, Remix, AI characters ilimitados, postagem direta no TikTok. **Pro US$ 199/mês**: 7.500 créditos ≈ 625 estáticos ou 31 vídeos de 15 s, 20 campanhas ao mesmo tempo, 10 workspaces, 10 pessoas, personagens de pessoa real ilimitados. "Upgrade later": o vídeo escolhido não é feito no trial |

## O que vale levar para o HookMill (ideias, sem código)
- Ler a oferta em background enquanto o usuário responde ao quiz, com um chip de progresso; hoje o HookMill lê a landing, o quiz e os subdomínios.
- Uma pergunta por tela, com atalho por número e teclado.
- Perguntar "veicula anúncios hoje?" e ramificar: quem diz sim conecta a Meta e parte dos próprios campeões; quem diz não parte da marca e dos concorrentes.
- Mostrar o relatório que a Meta vai preencher como prévia borrada antes de pedir a conexão (valor antes do pedido), sempre com a saída "seguir sem Meta".
- Perguntar o gasto mensal para segmentar: a faixa alta vira atendimento manual.
- Pedir as regras da marca (alegações, o que não pode, requisitos legais) já no onboarding; serve para o Compliance dos roteiros.
- Achar os concorrentes sozinho a partir do site e deixar o usuário confirmar ou remover; depois mostrar o "raio-x" (quantos anúncios cada um rodou, o mix de vídeo e estático) para criar urgência ("Yours start today").
- **Valor antes de pagar:** 3 estáticos grátis, gerados sem pedir nada, para revisar um a um (Skip / Improve / Edit / Keep), com marca d'água "Made using" que vira divulgação. Bate com a decisão de 29/10 do HookMill (variações grátis com prévia borrada antes de pagar).
- O paywall aparece só quando a pessoa escolhe o 1º **vídeo**: o estático é a amostra grátis e o vídeo é o produto pago. O plano é apresentado como "quantos anúncios você faz por mês", não em créditos.
- A galeria de formatos de vídeo (podcast, entrevista de rua, green screen, responder comentário, documentário, claymation) bate com o que a pesquisa no X apontou como em alta (`../../pesquisa-x/2026-12-04-formatos-variacoes-headlines.md`).
- Comparar com o onboarding v2 pedido pelo Tordan em 20/10 (`contexto-ais-os/STATUS.md`, sessão de 21/10).
