# Legenda móvel no editor simples — spec pro frontend (20/11/2026)

Mockup: `design/mockup-legenda-movel-2026-11-20.html` (Artifact). Só vale depois do ok do Gusta. Sem código de produção aqui.

## Problema
Quando o HookMill troca a legenda original pela nossa (`captionMode: 'replace'`), a nossa legenda é desenhada por cima do vídeo mas não existe como camada no manifesto. Não dá pra clicar, arrastar nem mudar estilo. O Gusta pediu poder mover.

## Decisão
1. Onde a legenda é nossa, ela vira camada `caption` (kind já existe em `EditLayerKind`), clicável.
2. Move só no eixo vertical, dentro de uma faixa segura. Estilo: tamanho (3 passos) e 2 cores.
3. Legenda queimada (`burned`) continua travada. Ao clicar, a faixa de aviso abaixo do vídeo explica em tom de informação.
4. Sobrepor rosto ou título só avisa (decisão de 16/11 mantida). Baixar vídeo nunca trava por isso.
5. Celular: sem arrastar. Botões Mais alto / Mais baixo (+ Voltar ao lugar). Os mesmos botões existem no computador.

As duas legendas são exclusivas por peça: `temQueimada` exige `captionMode !== 'replace'`, então uma peça tem a camada `burned` ou a camada `caption`, nunca as duas.

## Fluxo
- Clicar na legenda na prévia: seleciona, abre a aba Estilo, cartão Legenda com destaque azul (borda `--sel`).
- Clicar no vídeo fora de camadas: tira a seleção.
- Arrastar (só computador): zonas "interface do app" aparecem em cima e embaixo, linha pontilhada na posição original, encaixe magnético a ±1,4% com chip "Encaixou na posição original", chip "Limite da área segura" ao bater na borda.
- Soltar: grava (um passo no desfazer), "Salvo" pisca em "Salvando", e a checagem de sobreposição roda.
- Teclado: legenda focada, setas cima/baixo andam 1%, Shift+seta 5%.
- Botões: toque anda 2%, segurar anda contínuo (0,8% a cada 50 ms após 380 ms). Um passo no desfazer por gesto, não por tick.

## Manifesto (o que muda)
Em `video/src/lib/editor/moldura.ts` e `headline.ts`, quando `base.captionMode === 'replace'`, empurrar:

```ts
{
  id: 'caption', kind: 'caption', labelKey: 'editor.layer.caption',
  editable: editavel({ move: true, style: true }),   // sem resize, rotate, text, hide, fill
  limits: { maxChars: null, maxLines: null, minFontPx: null },
  optional: false, lockedReason: null, leavesEmptyCover: false,
}
```

`move: true` aqui significa só vertical. Sem tipo novo de manifesto: o eixo é regra da camada `caption`, e o validador (`comum.ts`) deve rejeitar `x` diferente do padrão (`not_editable` em `layers[i].transform` se mudar x ou rotação).

Valores no `EditDocLayerV3` da camada `caption`:

| Campo | Tipo | Regra |
|---|---|---|
| `captionY` (ou `transform.y`, o que já existir) | fração 0–1 da altura do quadro, centro da caixa | Limites abaixo |
| `style.size` | `'sm' \| 'md' \| 'lg'` | Fatores 0,8 / 1,0 / 1,23 sobre o tamanho padrão (5,6 / 7 / 8,6 cqw no mockup) |
| `style.color` | hex da lista | Branco `#ffffff`, Amarelo `#ffe14a`, Verde-limão `#c8f03c`, Preto `#111111` |
| `style.highlight` | hex da lista | Amarelo `#ffe14a`, Verde `#3ddc84`, Rosa `#ff5fa2`, Azul `#4aa8ff`, Branco `#ffffff` |

Regras do validador: `color !== highlight` (erro `bad_color`); hex fora da lista (`bad_color`); contorno não é editável e é derivado (luminância do texto < 90/255 usa contorno branco, senão preto). Se a API já tem `style.color` e `fontPx`, reaproveitar e mapear P/M/G só na UI.

### Limites de posição
- Caixa inteira dentro de **10% a 82%** da altura do quadro (formato 9:16). Fora disso o Reels e o TikTok cobrem com a interface deles.
- `centro ∈ [10% + h/2, 82% − h/2]`, onde `h` é a altura medida da caixa da legenda (muda com tamanho e número de linhas). Trocar o tamanho reaplica o limite.
- Em 4:5 e 1:1: usar 6% e 94% (sem interface de app). Posição fica em `formatOverrides[fmt]` como as outras camadas, pra mudar de formato não bagunçar.
- Posição padrão: a de hoje (no mockup, centro em 70%).

### Checagens novas (`checagens.ts`)
- `caption_over_face`: nível `warn`. A caixa da legenda (rect do layout) cruza o retângulo do rosto (`faceSafeBand` projetado no canvas) em mais de 15% da altura da legenda.
- `caption_over_text`: nível `warn`. Cruza o rect de outra camada de texto (título, headline). Mais de 15% da altura da legenda.
- Rodam ao soltar, ao tocar botão (depois do último toque) e ao trocar tamanho. Não rodam durante o arrasto. Nunca `block` nem `confirm`.
- Só rodam em peça com `captionMode === 'replace'`; as regras `caption_covered` e `caption_cut` da queimada seguem como estão.

## Telas e estados

### Prévia (computador)
| Estado | O que aparece |
|---|---|
| Padrão | Legenda como no vídeo final. Hover: contorno tracejado branco, cursor `grab`. |
| Selecionada | Contorno azul 1,5 px, alça de subir/descer (pílula azul à direita da caixa, sem as 8 alças de redimensionar do título), zonas "interface do app" em cima e embaixo. |
| Arrastando | Cursor `grabbing`, linha pontilhada na posição original, chips de encaixe e limite. Sem faixa de aviso. |
| Sobrepondo | Contorno âmbar na legenda, retângulo tracejado âmbar com chip "rosto" ou "título" na camada atingida. Faixa de aviso abaixo do vídeo. |
| Queimada clicada | Contorno tracejado azul na queimada, chip com cadeado "Legenda do vídeo", faixa `info`. |

### Aba Estilo, cartão "Legenda" (peça com legenda nossa)
Componentes shadcn/ui: `Card`, `Button` (variante `outline`, tamanho `lg` no celular, 48 px de altura), `ToggleGroup type="single"` pro tamanho, `ToggleGroup` com swatches redondos (ou `RadioGroup`) pras cores, `Button variant="link"` pra "Voltar ao lugar" e "Voltar tudo ao original".
- Posição: leitura em texto ("Posição original", "Subiu 12%", "Desceu 5%"), Mais alto, Mais baixo, Voltar ao lugar (desligado na posição original).
- Tamanho: Pequena, Média, Grande.
- Cor do texto e Cor da palavra falada: a cor já escolhida no outro grupo fica desligada (risco diagonal, `title` explicando).
- Nota fixa: "O contorno muda sozinho pra legenda sempre dar pra ler."
- Sem campo de fonte, sem campo de contorno, sem campo de texto (as palavras vêm da transcrição).

### Aba Estilo (peça com legenda original)
Cartão "Legenda" só com cadeado e texto: "Esta peça usa a legenda original do vídeo. Ela faz parte da imagem e não dá pra mover nem mudar." Sem controles.

### Faixa de aviso (um slot só, o que já existe embaixo do vídeo)
- `warn` rosto: "A legenda está em cima do rosto. Dá pra baixar assim mesmo." + botão "Voltar ao lugar".
- `warn` título: "A legenda está em cima do título. Dá pra baixar assim mesmo." + "Voltar ao lugar".
- `warn` os dois: "A legenda está em cima do rosto e do título. Dá pra baixar assim mesmo."
- `info` queimada: "Essa legenda já vem dentro do vídeo, então não dá pra mover nem mudar." + "Ver enquadramento" (vai pra aba Vídeo).
- A faixa de rosto/título some sozinha quando a sobreposição some. A `info` some ao clicar fora ou trocar de aba.

## Responsivo
- Container query do editor: abaixo de ~760 px é uma coluna (já é assim hoje).
- Celular: arrastar desligado (já decidido). A legenda se toca pra selecionar, sem alça.
- Celular, aba Estilo com legenda nossa: o vídeo fica **fixo no topo** (`position: sticky; top: 0`), menor (altura ~270 px no 390 px), com a faixa de aviso dentro do mesmo bloco. Sem isso a pessoa aperta Mais alto sem ver o resultado. Nas outras abas o vídeo rola normal.
- Alvos de toque dos botões de posição: mínimo 48 px de altura. Swatches 38 px.
- A barra de cima do celular esconde "Refazer" e o código da peça pra caber o Baixar vídeo.

## Textos (EN padrão, PT-BR)
| Chave sugerida | PT-BR | EN |
|---|---|---|
| `editor.layer.caption` | Legenda | Caption |
| `editor.caption.sub` | do HookMill | by HookMill |
| `editor.caption.hintDesktop` | Arraste a legenda na prévia ou use os botões. | Drag the caption on the preview or use the buttons. |
| `editor.caption.hintPhone` | Use os botões pra mexer na legenda. | Use the buttons to move the caption. |
| `editor.caption.position` | Posição | Position |
| `editor.caption.higher` / `lower` | Mais alto / Mais baixo | Higher / Lower |
| `editor.caption.home` | Voltar ao lugar | Back in place |
| `editor.caption.posHome` | Posição original | Original position |
| `editor.caption.posUp` / `posDown` | Subiu {n}% / Desceu {n}% | Moved up {n}% / Moved down {n}% |
| `editor.caption.size` | Tamanho (Pequena, Média, Grande) | Size (Small, Medium, Large) |
| `editor.caption.color` | Cor do texto | Text color |
| `editor.caption.highlight` | Cor da palavra falada | Spoken word color |
| `editor.caption.outlineNote` | O contorno muda sozinho pra legenda sempre dar pra ler. | The outline adjusts itself so the caption is always readable. |
| `editor.caption.snap` | Encaixou na posição original | Snapped to original position |
| `editor.caption.limit` | Limite da área segura | Safe area limit |
| `editor.caption.appUi` | interface do app | app interface |
| `editor.warn.captionFace` | A legenda está em cima do rosto. Dá pra baixar assim mesmo. | The caption covers the face. You can still download. |
| `editor.warn.captionText` | A legenda está em cima do título. Dá pra baixar assim mesmo. | The caption covers the title. You can still download. |
| `editor.warn.captionBoth` | A legenda está em cima do rosto e do título. Dá pra baixar assim mesmo. | The caption covers the face and the title. You can still download. |
| `editor.burned.chip` | Legenda do vídeo | Video caption |
| `editor.burned.info` | Essa legenda já vem dentro do vídeo, então não dá pra mover nem mudar. | This caption is part of the video, so it can't be moved or changed. |
| `editor.burned.panel` | Esta peça usa a legenda original do vídeo. Ela faz parte da imagem e não dá pra mover nem mudar. | This piece uses the video's original caption. It's part of the image and can't be moved or changed. |
| `editor.burned.goFraming` | Ver enquadramento | Open framing |

## O que o frontend precisa da API / do render
- Manifesto com a camada `caption` (acima) e `captionMode` exposto no estado do editor, pra decidir entre cartão com controles e cartão travado.
- O render (Remotion) ler `captionY`, `style.size`, `style.color`, `style.highlight` da camada `caption` ao desenhar a legenda `replace`. Prévia e render têm que bater: mesma fórmula de posição e de tamanho.
- Layout resolvido (`EditLayout`) devolver o rect da camada `caption` (já com a altura real das linhas) pra checagem e pro limite.
- `faceSafeBand` já está no guard; o retângulo do rosto projetado no canvas é o que a checagem `caption_over_face` usa.
- Validação no `PATCH` do doc: faixa de posição, lista de cores, `color !== highlight`. Erro `not_editable` se a camada não for `replace`.

## Pontos abertos pro Gusta
1. Borda da faixa segura é limite duro (a legenda não passa) ou só aviso como rosto e título? O mockup está duro, porque a interface do Reels/TikTok cobre a legenda ali e o resultado não tem como ficar bom.
2. Tamanho em 3 passos em vez de número. Está em 3 passos.
3. Só 2 cores (texto e palavra falada). Contorno e fonte fixos.
