# Handoff: Ramper LP — Webinar Landing Page

## Overview
Landing page de conversão para um webinar gratuito da Ramper (plataforma B2B SaaS de prospecção + CRM).
Objetivo: inscrever leads para o evento "Como criar uma operação de prospecção B2B previsível com dados, automação e IA".

## Sobre os arquivos de design
Os arquivos neste pacote são **referências de design criadas em HTML** — protótipos de alta fidelidade mostrando aparência e comportamento pretendidos, **não código de produção para copiar diretamente**.

A tarefa é **recriar esses designs no ambiente de código existente** (Next.js, React, etc.) usando os padrões e bibliotecas estabelecidos — ou, se não houver ambiente ainda, escolher o framework mais adequado.

## Fidelidade
**Alta fidelidade (hifi).** Os mocks têm cores finais, tipografia, espaçamento e interações definidas. O desenvolvedor deve recriar a UI pixel-a-pixel usando as bibliotecas e padrões do codebase.

---

## Estrutura de seções (ordem na página)

```
1. Header (fixo/sticky)
2. Hero
3. SectionPain         — "Sua prospecção ainda depende de esforço manual demais?"
4. SectionTransformation — "Saia da prospecção manual…"
5. SectionLearning     — "O que você vai aprender no webinar" (trilha de aprendizado)
6. SectionForWho       — "Para quem precisa gerar pipeline"
7. SectionAuthority    — "Por que a Ramper?"
8. RegistrationForm    — Formulário 2 passos
9. Faq
10. FinalCTA
11. Footer
```

---

## Design Tokens

### Cores
```
--green-primary:    #30C878   (CTAs, botões, destaques positivos)
--green-hover:      #1FA463   (hover de botão primário)
--green-tint:       #E9FAF0   (fundo de chips, badges verdes)
--navy-primary:     #172F57   (seções premium, header dark)
--navy-dark:        #10223F   (backgrounds mais escuros)
--navy-footer:      #0F2138   (footer)
--pink-accent:      #E01E5A   (badge "Ao vivo", destaque secundário)
--pink-tint:        #FCE8F0   (fundo de ícones de dor)
--page-bg:          #F7F9FC   (fundo de seções claras)
--border:           #D8E0EA   (bordas de cards e inputs)
--text-primary:     #101828
--text-secondary:   #5D6B7A
--text-tertiary:    #9AA7B5
--hero-bg:          #060e1c   (fundo escuro do hero)
```

### Tipografia
- **Fonte:** Inter (Google Fonts) — carregar pesos 400, 600, 700, 800
- **Display/H1:** `clamp(36px, 3.5vw, 44px)`, weight 800, tracking `-0.025em`, line-height 1.12
- **H2:** `clamp(26px, 3.5vw, 42px)`, weight 700, tracking `-0.02em`, line-height 1.12
- **H3/Card title:** 16–18px, weight 700, tracking `-0.01em`
- **Body LG:** 18px, weight 400, line-height 1.65, color `#5D6B7A`
- **Body MD:** 15–16px, weight 400/600, line-height 1.6–1.7
- **Body SM:** 13–14px
- **Caption/Label:** 11–12px, weight 700, uppercase, tracking `0.05em`

### Espaçamento
- Container max-width: `1180px`, padding lateral: `32px` (desktop), `24px` (mobile)
- Section padding: `96px 32px` (padrão), `80px 32px` (seções compactas), `60px 32px 80px` (Pain)
- Gap entre cards: `16–24px`
- Gap grid 2 colunas: `64px`

### Bordas e Sombras
```
--radius-input:     8–10px
--radius-card-sm:   12px
--radius-card:      16px
--radius-card-lg:   20px
--radius-panel:     24–28px
--radius-pill:      999px

--shadow-card:      0 8px 24px rgba(16,24,40,0.08)
--shadow-form:      0 24px 56px rgba(16,24,40,0.10)
--shadow-green:     0 12px 28px rgba(48,200,120,0.28)
```

### Ícones
- **Lucide** (`lucide-react` no React) — stroke `1.75px`, cor padrão `#5D6B7A`
- Logo Ramper: SVG customizado (arquivos `assets/ramper-logo.svg` e `assets/ramper-logo-white.svg` inclusos)

---

## Componentes

### Button
- **primary:** background `#30C878` → hover `#1FA463`, cor texto `#fff`, peso 700, border-radius `999px`
  - Shadow rest: `0 12px 28px rgba(48,200,120,0.28)`
  - Hover: `translateY(-1px)` + cor mais escura
  - Press: `scale(0.97)` + sem shadow
- **secondary:** background `#fff`, borda `2px solid #30C878`, texto `#1FA463`
- **darkOutline:** background transparente, borda `1.5px solid rgba(255,255,255,0.38)`, texto `#fff`
- Sizes: sm (h40, f14, p18), md (h52, f16, p28), lg (h58, f17, p34)
- Todos pill-shaped (`border-radius: 999px`)

### Badge / Eyebrow
- Pill, height `34px`, padding `0 16px`, font 14px weight 700
- Tons: green `#E9FAF0/text #1FA463`, navy `#EDF3FA/text #172F57`, pink `#FCE8F0/text #E01E5A`, onDark `rgba(255,255,255,0.12)/text #fff`
- Badge "Ao vivo" tem dot animado rosa com pulse animation

### Field (Input/Select)
- Height `46px`, border-radius `10px`, border `1px solid #D8E0EA`, bg `#F7F9FC`
- Focus: border `#30C878` + shadow `0 0 0 4px rgba(48,200,120,0.35)` + bg `#fff`
- Label: 11px, uppercase, tracking `0.05em`, color `#5D6B7A`
- Select: chevron SVG inline como background-image, padding-right `40px`

---

## Seções — Detalhes de layout

### 1. Header (sticky)
- Background branco; após scroll: `rgba(255,255,255,0.94)` + `backdrop-filter: saturate(180%) blur(12px)` + borda inferior `#E5EBF2`
- Altura: `72px`
- Conteúdo: logo esquerda | texto data (escondido ≤640px) + Button "Reservar minha vaga" (size sm) direita

### 2. Hero
- Background: `#060e1c` com radial-gradient multicamada azul marinho + ruído SVG sutil
- Grid 2 colunas iguais (`1fr 1fr`), gap `48px`, padding `56px 32px 24px`
- **Mobile (≤960px):** colapsa para 1 coluna, coluna direita (ilustração) oculta
- Esquerda: badges → h1 (highlight em "dados, automação e IA" com underline verde `rgba(48,200,120,0.85)`) → parágrafo → 2 CTAs em flex-wrap
- Direita: imagem do dashboard com float animation `translateY(0 → -10px)`, glow azul radial abaixo
- Faixa inferior: 3 infos (data, hora, duração) em flex centralizado com separadores verticais `rgba(255,255,255,0.14)` — no mobile empilham verticalmente, sem separadores

### 3. SectionPain
- Background `#F7F9FC`
- Header centralizado: Eyebrow + H2
- Grid `repeat(4,1fr)` com divisores verticais `1px solid #D8E0EA` entre colunas
- **Tablet (≤800px):** `repeat(2,1fr)`, divisores removidos
- **Mobile (≤560px):** `1fr`
- Cada card: ícone em container `44×44px` `border-radius 12px` bg `#FCE8F0` borda `#F5C6D5`, ícone cor `#E01E5A` → título 17px w700 → desc 15px `#5D6B7A`

### 4. SectionTransformation
- Background `#F7F9FC`
- Grid `1fr 1fr`, gap `64px`, alinhado ao centro
- Esquerda: Eyebrow → H2 → parágrafo `#5D6B7A` 18px
- Direita: lista de 5 checks — cada item flex com chip verde `28×28px` `border-radius 999px` bg `#E9FAF0` + ícone check `#1FA463` → texto 17px w600 `#101828`

### 5. SectionLearning — Trilha de aprendizado ⭐
- Background `#fff`
- **Header:** centralizado, max-width `680px`, Eyebrow + H2
- **Trilha:** container `max-width 760px`, `padding-left 70px`, `position: relative`
  - Linha pontilhada: `position: absolute`, `left: 23px`, `top: 24px` a `bottom: 24px`, `border-left: 2px dashed #BDEBD3`
  - **Nós de ícone:** `position: absolute`, `left: -70px`, `top: 18px`, `48×48px`, `border-radius 999px`, `background #fff`, `border: 2px solid #30C878`, `box-shadow: 0 0 0 6px #fff` (cria separação visual da linha)
  - **Cards:** bg `#fff`, border `1px solid #D8E0EA`, radius `16px`, padding `20px 22px`
    - Hover: border `rgba(48,200,120,0.55)` + shadow `0 8px 24px rgba(16,24,40,0.08)` + `translateY(-2px)`
    - Header do card: pill numerada (`01`–`06`) em `#E9FAF0/text #1FA463` + título 16px w700
    - Descrição: 14px `#5D6B7A`, line-height 1.65
  - **Nó final (flag):** `position: absolute`, `left: -1px`, `bottom: -26px`, `48×48px`, bg `#30C878`, ícone flag branco, shadow `0 0 0 6px #fff, 0 8px 20px rgba(48,200,120,0.35)`
  - **Mobile (≤640px):** `padding-left: 54px`, nós `38×38px`, linha em `left: 18px`, nós em `left: -54px`

### 6. SectionForWho
- Background `#172F57` (navy) com radial-gradient verde sutil no canto direito
- Header centralizado: Eyebrow (onDark) + H2 branco
- Grid `repeat(3,1fr)`, gap `16px`
- **Mobile (≤800px):** `repeat(2,1fr)`; **≤560px:** `1fr`
- Cards: bg `rgba(255,255,255,0.06)`, border `1px solid rgba(255,255,255,0.11)`, radius `20px`, padding `24px`
  - Hover: bg `rgba(255,255,255,0.10)` + border `rgba(48,200,120,0.4)`
  - Ícone em container `44×44px` radius `12px` bg `rgba(48,200,120,0.18)`, cor `#30C878`
  - Título 18px w700 branco, desc 14px `rgba(255,255,255,0.62)`

### 7. SectionAuthority
- Background `#F7F9FC`
- Grid `1fr 1fr`, gap `64px`
- Esquerda: Eyebrow + H2 + 2 parágrafos `#5D6B7A` 18px
- Direita: 3 cards verticais (flex-col, gap `14px`)
  - Card: border `1px solid #D8E0EA`, radius `16px`, bg `#fff`, shadow `0 2px 8px rgba(16,24,40,0.05)`, padding `22px`
  - Ícone `44×44px` radius `12px` bg `#E9FAF0`, cor `#1FA463`
  - Label 15px w700 `#172F57`, desc 15px `#5D6B7A`

### 8. RegistrationForm (2 passos)
- Background `#fff`
- Grid `1fr 480px`, gap `64px`
- **Esquerda:** Eyebrow + H2 + parágrafo + lista de 4 benefícios com ícone check + mini-card de data do evento (bg `#F7F9FC`, border `#D8E0EA`, radius `16px`)
- **Direita — Form card:** border `1px solid #D8E0EA`, radius `24px`, padding `32px`, shadow form
  - Step indicator: 2 passos com círculo numerado + label + divisor animado
    - Círculo ativo: bg `#172F57`, borda `#172F57`, texto branco
    - Círculo completo: bg `#30C878`, borda `#30C878`, ícone check
    - Círculo futuro: bg `#F7F9FC`, borda `#D8E0EA`, texto `#9AA7B5`
  - **Passo 1:** campos Nome + E-mail + botão full-width (desabilitado sem preenchimento)
  - **Passo 2:** recap do usuário (mini card com nome/email + link "Editar") + Cargo + Empresa + Select tamanho do time + botão full-width
  - **Sucesso:** ícone check grande + "Vaga garantida!" + e-mail confirmado + botão "Fazer outra inscrição"

### 9. FAQ
- Background `#fff`, max-width `820px` centralizado
- Accordion: cada item border `1px solid #D8E0EA` → ativo: `#30C878`, bg `#F7F9FC` → ativo: `#fff`
- Toggle: `+` rotaciona `45deg` ao abrir, transição `220ms cubic-bezier(0.4,0,0.2,1)`
- Conteúdo expande via `max-height` de `0 → 200px` com `280ms`

### 10. FinalCTA
- Background `#172F57`, radial-gradient verde centralizado
- Texto centralizado: H2 branco + parágrafo + Button primary lg + linha de rodapé tiny

### 11. Footer
- Background `#0F2138`
- Flex space-between, flexWrap: Logo | links | "© 2026 Ramper"

---

## Interações e Animações

| Elemento | Animação | Duração | Easing |
|---|---|---|---|
| Hero ilustração | Float `translateY(0 ↔ -10px)` | 5s | `ease-in-out infinite` |
| Badge "Ao vivo" dot | Pulse shadow rosa | 2s | `ease-in-out infinite` |
| Header sticky | Cor + blur | 200ms | `cubic-bezier(0.4,0,0.2,1)` |
| Botão hover | Cor + translateY(-1px) | 180ms | `cubic-bezier(0.4,0,0.2,1)` |
| Card hover (trail) | Border + shadow + translateY(-2px) | 200ms | padrão |
| Card hover (for-who) | Bg + border | 200ms | padrão |
| FAQ accordion | max-height 0→200px | 280ms | `cubic-bezier(0.4,0,0.2,1)` |
| FAQ toggle (+) | rotate 45deg | 220ms | `cubic-bezier(0.4,0,0.2,1)` |
| Form step progress | bg/border do divisor | 280ms | padrão |

---

## Responsividade

| Breakpoint | Mudanças |
|---|---|
| ≤960px | Hero colapsa p/ 1 col; ilustração oculta; grids 2-col viram 1-col |
| ≤800px | SectionPain 4-col → 2-col; SectionForWho 3-col → 2-col |
| ≤640px | Header: data oculta; Hero infos empilham; trilha encolhe (54px recuo); `<br>` em títulos removidos |
| ≤560px | SectionPain 2-col → 1-col; SectionForWho 2-col → 1-col |

---

## Assets

| Arquivo | Uso |
|---|---|
| `assets/ramper-logo.svg` | Logo navy, header claro |
| `assets/ramper-logo-white.svg` | Logo branco, surfaces navy/escuras |
| `lp/webinar-illustration-new.png` | Ilustração (disponível, não usada na versão atual) |
| `uploads/ChatGPT Image 8 de jun. de 2026, 12_48_05 (1).png` | Dashboard mockup no Hero |

---

## Arquivos de referência neste pacote

```
Landing Page.html          — entry point principal (HTML + React/Babel)
lp/components.jsx          — primitivos: Button, Badge, Eyebrow, Icon, Field, RamperLogo
lp/Header.jsx              — Header sticky
lp/Hero.jsx                — Hero section + HeroDashboard
lp/SectionsTop.jsx         — SectionPain + SectionTransformation
lp/SectionsBottom.jsx      — SectionLearning (trilha) + SectionForWho + SectionAuthority
lp/FormSection.jsx         — RegistrationForm (2 passos) + lógica de estado
lp/Faq.jsx                 — Faq (accordion) + FinalCTA
lp/Footer.jsx              — Footer
colors_and_type.css        — CSS tokens do design system Ramper
assets/ramper-logo.svg     — Logo oficial
assets/ramper-logo-white.svg — Logo branco
```

---

## Notas para o desenvolvedor

1. **State do formulário:** nome, email, cargo, empresa, time (string). Lógica de validação simples: step 1 só avança se nome + email preenchidos.
2. **Scroll suave:** `scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' })` (72px = altura do header).
3. **Ícones Lucide:** no React usar `lucide-react` — `<Layers />`, `<Database />`, `<Cpu />`, `<Sparkles />`, `<GitMerge />`, `<Activity />`, etc.
4. **Tweaks (opcional):** a versão de design tem um painel de tweaks para: headline (3 opções), subheadline (texto livre), cor de destaque (4 swatches). Não é necessário em produção.
5. **Idioma:** todo o copy é pt-BR. Não traduzir.
