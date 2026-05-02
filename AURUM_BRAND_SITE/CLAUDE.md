# AURUM Brand Site — CLAUDE.md

Instruções e contexto para o Claude Code trabalhar neste projecto.

---

## Visão Geral

Site de marca para **AURUM** — streetwear premium irlandês.  
Duas páginas estáticas (HTML/CSS/JS), sem framework, sem build step.  
Deploy via Vercel (`vercel.json` já configurado).

---

## Estrutura de Ficheiros

```
AURUM_BRAND_SITE/
├── index.html              ← Landing page (hero, produtos preview, story, valores, contacto)
├── products.html           ← Colecção completa + guia de tamanhos + contacto
├── assets/
│   ├── css/style.css       ← Único ficheiro CSS — design system completo
│   ├── js/script.js        ← GSAP + Lenis smooth scroll + ScrollTrigger + reveal
│   └── images/
│       ├── logo.svg                  ← SVG original (transparente, gold #C9A058)
│       ├── logo-clean.png            ← Logo PNG oficial (fundo branco, texto escuro)
│       ├── logo-gold.png             ← Logo PNG glitter dourado (fundo branco)
│       ├── photo-jacket-brick.jpg    ← Editorial: jacket close-up, parede tijolo
│       ├── photo-fullset-glass.jpg   ← Editorial: full body, edifício vidro
│       ├── photo-jacket-group.jpg    ← Editorial: grupo andaimes — card "The Collection"
│       ├── photo-fullset-street.jpg  ← Editorial: full body, rua urbana
│       ├── photo-tracksuit-bench.jpg ← Editorial: tracksuit cinza, banco cidade, AURUM bag
│       └── photo-jacket-walking.jpg  ← Editorial: jacket + cargo, plano americano, andaimes
├── logo aurum/             ← Logos originais enviados pela marca (não usar directamente)
├── roupas aurum/           ← Fotos originais (alta qualidade, não usar directamente)
├── vercel.json
└── CLAUDE.md               ← Este ficheiro
```

---

## Identidade Visual

### Cores (CSS custom properties)
```css
--aurum-black:      #050505   /* fundo geral */
--aurum-dark-grey:  #1a1a1a   /* secções alternadas (story, contact) */
--aurum-gold:       #C5A059   /* cor primária de destaque */
--aurum-gold-muted: rgba(197, 160, 89, 0.6)
--aurum-white:      #f5f5f5
--aurum-beige:      #e5e5e5   /* texto secundário */
```

### Tipografia
- **Serif** (títulos, produto names): `Playfair Display` — Google Fonts
- **Sans-serif** (corpo, nav, labels): `Inter` — Google Fonts
- Headings usam `font-weight: 400` (elegância, não bold)

### Logos — Regra de Uso
Os PNGs oficiais têm fundo branco. Para os usar em fundos escuros (este site é dark theme):
```css
filter: invert(1) hue-rotate(180deg);
mix-blend-mode: screen;
```
Isto remove o fundo branco matematicamente:
- branco → preto → screen com fundo escuro = transparente
- dourado → preservado (tom ligeiramente mais suave)

Nunca usar os PNGs com `background: white` ou `padding` em contexto de fundo escuro — fica com caixinha branca visível.

---

## Produtos e Preços

| Produto | Preço | Foto no site |
|---------|-------|--------------|
| Hybrid Jacket / Graphite | **€70** | photo-jacket-brick.jpg |
| Utility Cargo Pants / Graphite | **€50** | photo-fullset-glass.jpg |
| Graphite Hoodie & Joggers | **€80** | photo-tracksuit-bench.jpg |
| Hybrid Jacket + Cargo Pants Set | **€120** | photo-fullset-street.jpg |
| Hybrid Jacket / Graphite (2.º ângulo) | **€70** | photo-jacket-walking.jpg |
| The Collection | From €50 | photo-jacket-group.jpg |

Grid: 6 cards (3×2 desktop, 2×3 tablet, 1×6 mobile).

Moeda: **Euro (€)** — não usar £ (libras) nem $ (dólares).

---

## Informações de Contacto

| Canal | Handle / Número |
|-------|-----------------|
| WhatsApp | `085 872 0983` (formato irlandês: grupos 3-3-4) |
| Instagram | `@AURUM.Ltd_` |
| TikTok | `@AURUM.Ltd_` |
| Email | `aurum.ltd1@gmail.com` |

Link WhatsApp: `https://wa.me/353858720983` (353 = código IE, sem o zero inicial)  
Formato display: `085 872 0983` — sempre com espaços nos grupos corretos.

---

## Guia de Tamanhos (products.html)

Três tabelas, medidas em centímetros:

### Hybrid Jacket (VVBA250508)
XS–XL: front length, shoulder, 1/2 bust, 1/2 hem, armhole, sleeve length, 1/2 bicep, 1/2 cuff, neck width, front neck drop.

### Utility Cargo Pants (VVBA250509)
XS–XL: 1/2 waist, 1/2 hip, 1/2 thigh, 1/2 knee, 1/2 hem, front rise, back rise, waistband, inseam.

### Graphite Hoodie & Joggers (VV250407) — duas sub-tabelas
Hoodie XS–XL: front length, 1/2 bust, hem, shoulder, neck width, sleeve length, bicep, cuff.  
Joggers XS–XL: 1/2 waist, 1/2 hip, thigh, 1/2 hem, front rise, back rise, inseam, waistband.

---

## Stack Técnica

| Lib | Versão | Uso |
|-----|--------|-----|
| GSAP | 3.12.5 | Animações hero entrance, stagger cards |
| ScrollTrigger | 3.12.5 (plugin GSAP) | Animações on-scroll |
| Lenis | 1.1.14 | Smooth scroll + integração com GSAP ticker |

CDNs via `<script>` no final do `<body>` — sem npm, sem bundler.

---

## Convenções e Decisões

- **Sem build step** — editar HTML/CSS/JS directamente. Nada de Sass, Webpack, Vite.
- **Sem frameworks** — HTML vanilla, sem React/Vue/Svelte.
- **Reveal animations** — classe `.reveal` + IntersectionObserver em `script.js`. Adicionar `.reveal` a qualquer elemento para animar on-scroll.
- **Nav fixa** — `position: fixed`, altura ~80px. Secções com scroll-anchor devem ter `scroll-margin-top: 80px` ou padding-top equivalente.
- **Hero** — `min-height: 100vh`, `padding: 8rem 5% 4rem` para compensar a nav fixa.
- **Produto watermark** — `.product-card::before` usa `logo-gold.png` como background-image com `filter: brightness(0) invert(1)` a 20% opacity.
- **Animação glow do logo** — keyframe `logo-glow` em CSS, aplicado ao `.hero-logo-large`.
- **Copyright** — `© 2026 AURUM. ALL RIGHTS RESERVED.`

---

## O que NÃO Fazer

- Não adicionar novos ficheiros CSS ou JS — tudo vai em `style.css` e `script.js`.
- Não usar `height: 100vh` no hero — usar `min-height: 100vh` para evitar logo cortada.
- Não escrever preços em £ ou $ — apenas €.
- Não escrever o número como `0858 720 983` — formato correcto: `085 872 0983`.
- Não usar os PNGs com fundo branco sem o CSS `filter: invert(1) hue-rotate(180deg) + mix-blend-mode: screen`.
- Não adicionar páginas novas sem actualizar a navegação em ambas as páginas existentes.
