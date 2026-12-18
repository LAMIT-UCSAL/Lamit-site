---
name: LAMIT
description: Site institucional da liga acadêmica de tecnologia da UCSal. Energia de transmissão de hackathon sobre fundo escuro, com um gradiente animado como atmosfera, Montserrat e cantos suavizados, no mesmo padrão da Lamit Store.
colors:
  cobalt: "#0A3383"
  amber: "#C17402"
  gold: "#D7C06B"
  signal-blue: "#164194"
  signal-orange: "#E84B13"
  night: "#081536"
  ink: "#0B0D12"
  paper: "#FBFAF8"
  paper-2: "#F2EFE8"
  gold-ink: "#7D6310"
  orange-ink: "#B83A0C"
  white: "#FFFFFF"
  black: "#000000"
  gold-bright: "#FFBB00"
typography:
  display:
    fontFamily: "Montserrat, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(2.7rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "clamp(2.2rem, 5vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "0.95rem–1rem"
    fontWeight: 400
    lineHeight: 1.65–1.8
    letterSpacing: "normal"
  label:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "0.72rem–0.9rem"
    fontWeight: 700
    lineHeight: "normal"
    letterSpacing: "0.12rem–0.2rem"
    textTransform: "uppercase"
rounded:
  sm: "8px"
  md: "12px"
  lg: "20px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "52–56px"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    border: "1px solid fg 50%"
    rounded: "{rounded.md}"
    height: "48–52px"
  button-outline-hover:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
  glass-panel:
    backgroundColor: "bg 45% + backdrop-filter blur(18px)"
    border: "1px solid fg 18%"
    rounded: "{rounded.lg}"
  glass-panel-light:
    backgroundColor: "{colors.white}"
    backdropFilter: "none"
  brand-panel-light:
    background: "radial-gradient âmbar sobre {colors.cobalt}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
  chip:
    border: "1px solid fg 30%"
    rounded: "{rounded.pill}"
  award-badge:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

# Design System: LAMIT

Este documento descreve o site **como ele está hoje no código**. A fonte da verdade são os tokens no `:root` de `src/styles/style.css`; se este texto e o CSS discordarem, vale o CSS, e este arquivo deve ser corrigido.

Histórico: até 2026-10 o site usava a fonte BB Manual Mono, caixa alta em tudo e cantos retos. Desde a padronização com a Lamit Store (2026-10-14) a tipografia, os cantos e os nomes de cor seguem a loja (`lamit-store/css/tokens.css`).

## Visão geral

**Norte criativo: "transmissão de hackathon".** O site parece a cobertura ao vivo de uma competição, não um folheto institucional:
- vídeos em loop na abertura da Home;
- um gradiente WebGL animado (Grainient, cobalto → âmbar → cobalto, com granulado) atrás das páginas internas;
- fundo preto, texto branco e uma paleta curta.

O tom é institucional primeiro (é uma liga acadêmica formal), mas a superfície empresta a intensidade de uma transmissão.

**Características:**
- Dois temas: **escuro** (padrão, fundo preto) e **claro** (papel `#FBFAF8`, como a loja). Os componentes usam *papéis* de cor que mudam com o tema, nunca a cor bruta.
- Uma única família tipográfica, **Montserrat**, de 400 a 800. A hierarquia vem de tamanho, peso e espaçamento.
- Cantos suavizados com quatro tokens de raio.
- Praticamente sem sombra: a profundidade vem do gradiente, de máscaras de opacidade e do vidro (desfoque).
- Laranja é o sinal de interação: hover, foco, sublinhado do menu e página ativa.

## Cores

Todas as cores do CSS vêm de variáveis. **Não escreva hex solto em CSS novo**; para transparência use os canais `-rgb`, por exemplo `rgba(var(--color-fg-rgb), 0.3)`.

### Marca
| Token | Valor | Uso |
|---|---|---|
| `--color-cobalt` | `#0A3383` | Âncora fria do Grainient, painéis de marca no tema claro |
| `--color-amber` | `#C17402` | Contraponto quente do Grainient. Só dentro de gradientes, nunca como cor sólida |
| `--color-gold` | `#D7C06B` | Kickers e rótulos no tema escuro, selo de premiação |
| `--color-signal-blue` | `#164194` | Botão principal |
| `--color-signal-orange` | `#E84B13` | Hover, foco, sublinhado, página ativa |
| `--color-night` | `#081536` | Fundo da narrativa da Home; títulos no tema claro |

### Apoio
| Token | Valor | Uso |
|---|---|---|
| `--color-ink` | `#0B0D12` | Texto escuro (tema claro e sobre o laranja) |
| `--color-paper` / `--color-paper-2` | `#FBFAF8` / `#F2EFE8` | Fundo e faixas alternadas do tema claro |
| `--color-gold-ink` | `#7D6310` | Dourado para texto sobre papel (contraste 5,5:1) |
| `--color-orange-ink` | `#B83A0C` | Laranja para texto sobre papel (5,5:1) |
| `--color-gold-bright` | `#FFBB00` | E-mail acionável na página de contato |
| `--color-white` / `--color-black` | | Base do tema escuro |

### Papéis (use estes nos componentes)
| Papel | Escuro | Claro |
|---|---|---|
| `--color-bg` | preto | papel |
| `--color-fg` | branco | tinta |
| `--color-kicker` | ouro | ouro-tinta |
| `--color-heading` | branco | night |
| `--color-bg-section` | preto | papel-2 |

### Regras
- **Laranja com texto escuro.** Branco sobre `--color-signal-orange` não passa no contraste AA. Todo hover ou foco que pinta o fundo de laranja troca o texto para `--color-ink`.
- **Âmbar não é cor sólida.** Ele existe para se misturar no gradiente.
- **Texto sobre o Grainient no tema claro.** O gradiente é colorido e o texto `ink` some sobre ele. Cabeçalhos ficam num **painel de marca** (cobalto com brilho âmbar e texto branco, redefinindo os papéis localmente). Listas, formulários e cards ficam numa **superfície branca**. Elementos pequenos soltos, como contadores ou o link "Voltar", viram etiqueta branca (`--radius-pill`).

## Tipografia

**Família:** Montserrat (Google Fonts, pesos 400, 500, 600, 700 e 800, carregada no `index.html`), via `--font-primary`. Texto suavizado (`-webkit-font-smoothing: antialiased`). Não introduza outra família.

### Hierarquia
- **Display** (800, `clamp(2.7rem, 6vw, 5rem)`, tracking -0.02em): o `h1` dos cabeçalhos de página (Diretoria, Projetos). No máximo um por página.
- **Headline** (800, `clamp(2.2rem, 5vw, 3.6rem)`): nome do diretor, nome do projeto na página do projeto.
- **Títulos** `h1`–`h3`: sempre 800, tracking -0.02em, cor `--color-heading` (regra global).
- **Body** (400, 0.95–1rem, entrelinha 1.65–1.8): parágrafos, com medida de 480 a 760px.
- **Label / kicker** (700, 0.72–0.9rem, tracking 0.12–0.2rem, **caixa alta**, cor `--color-kicker`): etiquetas acima de títulos, rótulos de campo, datas, índices.

### Caixa alta
Só nos elementos de sinalização: menu, kickers, rótulos, datas e índices. Títulos e textos seguem a caixa do conteúdo. A lista de classes em caixa alta fica no bloco "Caixa alta" no topo de `style.css`; ao criar um kicker novo, use `text-transform: uppercase` na própria classe ou entre nessa lista.

## Layout

- O conteúdo das páginas internas fica em colunas centralizadas: cabeçalho com até 760px (960px no tema claro, por causa do painel), conteúdo com 960px (página do projeto) a 1120px (grade de projetos). A Home e a Diretoria usam faixas de largura total.
- O texto é centralizado por padrão (`body { text-align: center }`). Texto corrido longo, como painéis de Problema e Solução ou listas, deve ser alinhado à esquerda na própria classe.
- O menu é fixo no topo (`--header-h: 76px`). O rodapé (créditos, copyright, redes) fica no fim da página, sem acompanhar a rolagem. Toda página deve deixar pelo menos 60px livres embaixo do conteúdo para ele.
- **Breakpoints:** 920px (menu vira gaveta, grades de 3 colunas viram 2), 760px (tudo em uma coluna, paddings menores), 480px e 560px para ajustes finos da Home.
- **Grade da vitrine:** 3 colunas no computador, 2 até 920px, 1 até 760px.

## Profundidade

- `box-shadow: none !important` é global. A única exceção é o aviso de cookies, que precisa se destacar sobre qualquer página.
- A profundidade vem do Grainient, de máscaras de opacidade nas bordas de vídeos e fotos, e do vidro.
- **Vidro** (no tema escuro): fundo `rgba(bg, 0.45)`, `backdrop-filter: blur(18px)` e borda `rgba(fg, 0.18)`. Usado no formulário de contato, nos painéis e filtros da vitrine e no CTA final da Home.
- **No tema claro o vidro vira superfície branca sólida, sem desfoque.** O desfoque espalhava os brilhos do gradiente e criava manchas.

## Formas

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 8px | Detalhes, marcadores |
| `--radius-md` | 12px | Botões, campos, setas |
| `--radius-lg` | 20px | Fotos, cards, painéis, formulário |
| `--radius-pill` | 999px | Chips de tag, selos, etiquetas |

O CTA "Acesse Nossos Links" da Home é a exceção: faixa de ponta a ponta, sem raio.

## Componentes

### Botões
- **Principal** (`.btn-primary`, `#sendBtn`, `.projeto-btn--primary`): fundo Signal Blue, texto branco, 700, 52–56px de altura, `--radius-md`. Hover e foco: fundo laranja, texto `ink`.
- **Contorno** (`.projeto-btn`, `.project-filters__clear`): fundo transparente, borda `rgba(fg, 0.5)`, mesmo hover laranja. No tema claro, sobre o gradiente, vira botão branco com texto `ink`.
- **Vidro** (`.home-cta__button`, CTA final da Home): vidro com hover tingido de laranja a 20%.
- **Links externos** abrem em nova aba com `rel="noopener noreferrer"`, levam a seta `↗` e um aviso "(abre em nova aba)" em `.sr-only`.

### Campos
- `select`, `input` e `textarea`: 48px de altura mínima, `--radius-md`, fundo `rgba(fg, 0.06)` e borda `rgba(fg, 0.3)`. O `textarea` do contato cresce com o texto, sem alça de redimensionar.
- Rótulo visível acima do campo, no estilo label/kicker.

### Foco
Todo elemento interativo tem foco visível: contorno de 2px em `--color-signal-orange` com `outline-offset: 2px`, ou o mesmo tratamento do hover. Nunca remova o foco sem colocar outro no lugar.

### Navegação
- Logo à esquerda, links no centro e botão de tema à direita, todos em caixa alta e negrito.
- **Página ativa**: o link recebe `aria-current="page"` e um sublinhado laranja de 2px. O mesmo sublinhado cresce do centro no hover.
- Abaixo de 920px os links vão para uma gaveta aberta pelo botão de três traços (`.nav-toggle`).

### Cabeçalho de página (`.diretoria-hero`, `.projetos-hero`)
Kicker "LAMIT" em ouro, `h1` Display e uma frase de introdução. No tema claro vira painel de marca. Páginas novas devem reaproveitar essas regras (adicionando o seletor ao lado) em vez de criar outro estilo.

### DirectorBanner
Linha de largura total que alterna foto e conteúdo (índice, cargo, nome e descrição), invertendo a ordem a cada diretor. A foto tem máscara de opacidade na borda. O TiltedCard dá à foto uma inclinação 3D com física de mola, só no computador.

### Vitrine de projetos
- **Filtros** (`ProjectFilters`): barra de vidro com três `select` (ano, hackathon, tema) e "Limpar filtros" quando há filtro ativo. O estado fica na URL.
- **Painéis** (Problema, Solução): vidro no escuro, branco no claro. Título em estilo label, texto à esquerda.
- **Tags**: chips com borda `rgba(fg, 0.3)` e `--radius-pill`.
- **Selo de premiação**: pílula dourada com texto `ink` e um rótulo interno "PREMIADO" invertido (fundo `ink`, texto ouro). Aparece só quando o projeto tem `award`; nunca use emoji no lugar.
- **ProjectCard** (#7) e **MemberCard** (#11) devem seguir estas regras: `--radius-lg`, vidro ou branco conforme o tema, kicker em ouro e o card inteiro como link com foco visível.

## Faça e não faça

**Faça**
- Use o Grainient como fundo de toda página interna nova (`<GrainientBackground />`).
- Use os papéis de cor (`--color-fg`, `--color-bg`, `--color-kicker`, `--color-heading`) e teste nos **dois temas**, no computador e no celular (390px).
- Ao pintar algo de laranja no hover, troque o texto para `--color-ink`.
- Imagens em WebP, com `width`, `height` e `alt`; `loading="lazy"` abaixo da dobra.
- Reaproveite as classes de cabeçalho, painel e botão que já existem antes de criar novas.

**Não faça**
- Hex solto no CSS, ou cores fora da paleta acima.
- Outra fonte além da Montserrat.
- `box-shadow` em componentes (é anulado globalmente).
- Caixa alta em títulos ou textos corridos.
- Texto `ink` direto sobre o Grainient no tema claro: use painel de marca, superfície branca ou etiqueta.
- Emoji como ícone de interface.
