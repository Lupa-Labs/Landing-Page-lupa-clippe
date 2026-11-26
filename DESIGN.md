---
name: Lupa Digital
description: A press-clipping archive you walk into. Grey steel drawers, index cards, a yellow folder, and the Lupa yellow as the highlighter that marks the mention found.
colors:
  lupa-yellow: "#F9DA63"
  yellow-hover: "#FFE47E"
  yellow-mustard: "#E2B520"
  yellow-ochre: "#7A5D00"
  on-yellow: "#2E302D"
  lupa-grey: "#4B4D4A"
  graphite: "#2E302D"
  graphite-2: "#3A3C39"
  graphite-3: "#4B4D4A"
  graphite-raised: "#4C4E4B"
  void: "#191A18"
  footer-dark: "#1D1E1C"
  card-paper: "#F1F2EE"
  card-paper-2: "#E4E5E2"
  tab-rest: "#CFD1CC"
  hairline: "#DADCD7"
  paper-line: "#C9CBC6"
  ruled: "#CDD0C6"
  folder-plane: "#EFCD4F"
  folder-face: "#F9DA63"
  folder-edge: "#D2AE33"
  folder-ink: "#3E403D"
  folder-body: "#2E302D"
  ink-2: "#3E403D"
  ink-3: "#62645F"
  graphite-label: "#555754"
  field-stroke: "#8F918B"
  mute: "#ABADA6"
  stamp-ink: "#3E403D"
  error: "#A8261C"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(96px, 14vw, 220px)"
    fontWeight: 600
    lineHeight: 0.8
    letterSpacing: "-0.03em"
  headline-hero:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(34px, min(4vw, 6.2vh), 60px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(34px, 3.6vw, 52px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.1
  figure:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "\"tnum\", \"lnum\""
  wordmark:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "28px"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.09em"
    fontVariation: "\"wdth\" 75"
  label-wide:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.3em"
    fontVariation: "\"wdth\" 125"
rounded:
  control: "2px"
  sheet: "3px"
  folder: "6px"
  round: "50%"
spacing:
  gutter: "40px"
  gutter-sm: "16px"
  stack-sm: "12px"
  stack-md: "24px"
  stack-lg: "56px"
  section: "120px"
  section-sm: "80px"
  nav-h: "72px"
components:
  button-primary:
    backgroundColor: "{colors.lupa-yellow}"
    textColor: "{colors.on-yellow}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.yellow-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.graphite}"
    textColor: "#FFFFFF"
  index-card:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sheet}"
    padding: "36px 44px 50px"
    width: "600px"
  caption-card:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sheet}"
    padding: "30px 34px 22px"
  readout:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sheet}"
    padding: "20px 24px"
  manila-folder:
    backgroundColor: "{colors.folder-face}"
    textColor: "{colors.folder-body}"
    rounded: "{rounded.folder}"
    padding: "64px 64px 72px"
  filing-tab:
    backgroundColor: "{colors.tab-rest}"
    textColor: "{colors.graphite-3}"
    typography: "{typography.button}"
    rounded: "{rounded.folder}"
    padding: "0 24px"
    height: "56px"
  filing-tab-active:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.graphite}"
  drawer-plate:
    backgroundColor: "{colors.graphite-3}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sheet}"
    padding: "22px 34px"
  outlet-chip:
    backgroundColor: "transparent"
    textColor: "{colors.card-paper}"
    rounded: "{rounded.control}"
    padding: "14px 22px"
  ficha-form:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sheet}"
    padding: "40px 44px 48px"
  ficha-field:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    typography: "{typography.body}"
    rounded: "0"
    padding: "8px 0 9px"
    height: "44px"
  via-option-selected:
    backgroundColor: "{colors.graphite}"
    textColor: "#FFFFFF"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  nav:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.mute}"
    height: "{spacing.nav-h}"
  ledger:
    backgroundColor: "{colors.graphite-2}"
    textColor: "{colors.mute}"
    typography: "{typography.label}"
    height: "76px"
---

# Design System: Lupa Digital

## Overview

**Creative North Star: "The Clipping Archive (Arquivo de Recortes)"**

The page is a press-clipping archive you walk into. Every surface is an archive object: a graphite steel wall of drawers swept by a magnifying lens, index cards (fichas) on ruled paper, a manila folder (pasta manila), paper piles (pilhas) that measure volume, filing-cabinet tabs, rubber stamps, a ficha form. Nothing on the page is a generic SaaS hero or feature grid; if a new section cannot be named as an object you would find in a clipping office, it does not belong yet.

Material carries the mood. Dark brushed steel (graphite with top-lit bevels) holds the paper; paper is cool off-white with pale-blue rules; manila is the one warm plane. Typography is editorial: Bodoni Moda speaks the headlines like a magazine masthead, condensed uppercase Archivo files the labels like typed index tabs. The Lupa yellow is the highlighter pen: it marks the mention found, the active item, and the one thing to do.

Motion is physical and calm. Paper rises and settles on a long out-expo curve; drawers slide out; stamps hit with overshoot; the lens drifts on a slow sine. Everything has a still, fully legible reduced-motion state. The visual world comes from the user's own Claude Design model ("Lupa Clipping, nova identidade" + landing page); this built page is now the authority.

**Key Characteristics:**
- Graphite steel planes hold paper objects; paper is never floating on nothing.
- Lupa Yellow (#F9DA63) as the highlighter mark and the one action; Lupa Grey (#4B4D4A) as the steel family.
- Bodoni Moda headlines, condensed uppercase Archivo labels, wide Archivo only for the "Clipping" sub-wordmark.
- Hard, small corners (2px controls, 3px sheets, 6px folder tabs).
- Physical depth: bevels, paper edges, long soft drop shadows.
- Motion grammar: `cubic-bezier(.16,1,.3,1)` for paper and metal, overshoot `cubic-bezier(.2,1.6,.4,1)` for stamps.

## Colors

Brand palette (2026-11-26, supplied by the client): **Lupa Yellow `#F9DA63`** and **Lupa Grey `#4B4D4A`**. Grey steel and cool index-card paper hold the page; yellow is the highlighter (marca-texto) that marks what was found, and the one plane where the brand speaks at full volume (the "Sobre" folder).

### Primary (yellow)
- **Lupa Yellow** (`lupa-yellow`): the logo arrows, the primary action button ("Pedir proposta", "Enviar ficha") with `on-yellow` text, the highlighter band behind the hero `<em>` and every `<mark>`, the ficha and form head rules (4px band), drawer tags under the lens, the active step marker, the active filing-tab baseline, the open FAQ disc, the selected volume pile, the hero scrubber, focus rings on steel, text selection.
- **Hover Yellow** (`yellow-hover`): primary button hover only.
- **Mustard** (`yellow-mustard`): thin (3px) accent rules on light paper where the pale yellow would vanish: caption-card underline, table header rule, tab-card list rule, process progress bar, system-window head rule.
- **Ochre** (`yellow-ochre`): accent text and icons on paper (active tab icon, check icons, FAQ hover, links in the status note); 5.9:1 on white.
- **On Yellow** (`on-yellow`): all text and icons placed on yellow. Never white on yellow.

### Neutral (steel, Lupa Grey family)
- **Graphite** (`graphite`): main page plane, nav, volume/contact sections; primary text on paper.
- **Raised Steel** (`graphite-2`), **Lupa Grey** (`graphite-3` = brand grey): raised planes, hairlines on steel, the footer plane (gradient around Lupa Grey).
- **Void / Footer Dark** (`void`, `footer-dark`): shadows behind the drawer wall, darkest backdrops.
- **Steel Mute** (`mute`): secondary text on dark steel. On the Lupa Grey footer use `#D6D8D1` for AA.

### Neutral (paper)
- **Index-Card Paper** (`card-paper`), **Second Sheet** (`card-paper-2`), **Tab Rest**, **Hairline**, **Paper Line** as before; **Ruled** (`ruled`) is now a warm neutral rule instead of pale blue, so the page keeps to the two-colour brand.
- **Stamp Ink** (`stamp-ink`): rubber stamps ("Arquivado", "Recebido") print in grey ink; yellow ink would not read on paper.
- **Error** (`error`): form error underline and message only. It is a status colour, not a brand accent.

### Folder (yellow)
- **Folder Plane / Face / Edge** (`folder-plane`, `folder-face`, `folder-edge`): the "Sobre" section is a yellow folder on a slightly deeper yellow plane; text on it is `folder-body`/`folder-ink` grey (≈9:1).

### Named Rules
**The Highlighter Rule.** Yellow marks; it fills only the primary button, small discs/tags, highlighter bands, and the one folder plane. It is never text on light paper (use ochre) and never a thin hairline on paper (use mustard).

**The Found-Item Rule.** Inside any set of peers only the active or found one turns yellow. The logo encodes forward motion: two arrows, the brand moving the mention to the client.

**The One Action Rule.** The yellow button is reserved for the single conversion path. Every other button is the graphite outline secondary or a plain text control.

### Logo
"Lupa Digital" lockup: two solid arrows (a short bracket and a large chevron) beside "LUPA / DIGITAL" in a monoline geometric capital. Rebuilt as vector in `index.html` (`#logo-lupa` symbol, colours via `--l-mark` / `--l-type`), `assets/img/logo-lupa.svg` (grey, for light backgrounds), `assets/img/logo-lupa-negativo.svg` (yellow arrows, paper letters, for dark) and `assets/img/favicon.svg` (yellow arrows on Lupa Grey). On steel: yellow arrows + paper letters. On paper: all Lupa Grey.

## Typography

**Display Font:** Bodoni Moda (with Georgia, serif), self-hosted upright latin subset, weights 400–900, optical sizing on.
**Body Font:** Archivo (with system-ui, sans-serif), self-hosted variable, weights 100–900, width 62–125%.
**Label Font:** Archivo at 75% width, uppercase.

**Character:** A fashion-magazine masthead set against a typed archive tab. Bodoni's high contrast gives the press its editorial voice; condensed Archivo labels keep the filing system precise and quiet.

### Hierarchy
- **Display** (600, clamp(96px, 14vw, 220px), 0.8): the footer "lupa" wordmark only.
- **Headline Hero** (500, clamp(34px, min(4vw, 6.2vh), 60px), 1.02, balanced): the H1 on the hero ficha; height-aware so the card fits the viewport.
- **Headline** (500, clamp(34px, 3.6vw, 52px), 1.08, max 22ch, balanced): section headings.
- **Title** (500, 40–44px, 1.05): scroll caption cards, process slides, media tab card. 30–36px on mobile.
- **Title Small** (500, 26–34px): record heading, "Ficha de solicitação".
- **Figure** (Bodoni 500, 48px, tabular lining numerals): the volume readout; outlet plates use Bodoni 500 at 34px.
- **Body Lead** (400, 17px/28px, max 46–60ch): hero lead, section subs, caption copy.
- **Body** (400, 16px/1.5; long-form 18px/30–31px, max 58–62ch on paper): folder copy, slides, FAQ answers.
- **Label** (600, 12px, 0.09em, uppercase, 75% width): drawer tags, ficha footers, table headers, readout labels, field labels context, ledger, stamps.
- **Label Wide** (600, 11px, 0.3em, uppercase, 125% width): the "Clipping" sub-wordmark only.

### Named Rules
**The Masthead Rule.** Bodoni Moda is for headlines, figures, step numerals and the wordmark. It never sets body copy, buttons or labels.

**The Typed Tab Rule.** Every label is condensed uppercase Archivo with 0.09em tracking. Labels sit on objects (tags, footers, table heads, dt terms, stamps); they are not stacked above headings as section kickers.

**The Ledger Numerals Rule.** Counts, dates, pages, CM and R$ values use tabular lining numerals.

## Layout

A single centered column, max 1280px with 40px gutters (16px under 640px). Sections are full-bleed material planes (steel, manila, paper) stacked vertically with generous padding (120px; 96–140px by section; 80px on mobile). Inside, content is two-column asymmetric grids (1.15/1, 0.8/1.2, 0.9/1.1, or a 220px step rail beside a slide viewport) that collapse to one column at 980px.

The hero is a 3600px scroll scene (3000px on mobile) with a sticky viewport under the 72px nav (64px on mobile). The drawer wall is a 6-column grid of 150px drawers with 10px gaps (3 columns at 980px). The ficha sits left; four drawer caption cards take turns in the same slot as the scroll progresses; a 2px progress scrubber runs on the right edge; a ledger strip of four figures pins to the bottom.

Breakpoints: 1080px (nav links collapse into a dropdown), 980px (single-column grids, 3-column wall), 640px (mobile spacing, record table becomes labelled grid cells), 380px (wordmark text hides, symbol only), and min-height 2400px (very tall screens drop the scroll scene for a static 900px hero).

## Elevation & Depth

Depth is physical, not ambient. Steel is lit from above (a 1px white inset highlight at the top, a dark inset at the bottom, a top-to-bottom gradient). Paper has thickness (a 2px solid edge in a slightly darker paper tone directly under the sheet) and casts a long, soft, negatively spread shadow onto the steel. Lifting is a state: drawers slide forward and gain a deeper shadow when open; the primary button rises 2px on hover and presses flat on active.

### Shadow Vocabulary
- **Steel bevel** (`inset 0 1px 0 rgba(255,255,255,.12), inset 0 -1px 0 rgba(0,0,0,.6)`): drawer faces, outlet plates, nav.
- **Drawer open** (`inset 0 1px 0 rgba(255,255,255,.14), 0 26px 36px rgba(0,0,0,.65)`): a drawer pulled out (with `translateY(24px) scale(1.035)`).
- **Ficha lift** (`0 2px 0 #C9CBC6, 0 30px 60px -12px rgba(0,0,0,.7)`): the hero index card; caption cards use `0 30px 60px -14px rgba(0,0,0,.75)`.
- **Form lift** (`0 40px 70px -20px rgba(0,0,0,.75)`): the ficha form on steel.
- **Folder lift** (`0 2px 0 #A9854C, 0 40px 60px -30px rgba(60,40,10,.55)`): manila folder, warm-tinted shadow.
- **Primary press** (`0 2px 0 rgba(0,0,0,.35), 0 10px 24px -8px rgba(0,0,0,.5)`; hover `0 4px 0 …, 0 16px 30px -10px …`): the yellow button's physical key.
- **Lens ring** (`0 0 0 10px #2B2D31, 0 0 0 11px #5A5E64, inset 0 2px 0 rgba(255,255,255,.18), 0 30px 50px rgba(0,0,0,.6)`): the magnifier's metal rim.
- **Stamp ring** (`inset 0 0 0 2px paper, inset 0 0 0 4px yellow` over a yellow border, `mix-blend-mode: multiply`): the double-ruled rubber stamp.

### Named Rules
**The Thickness Rule.** Paper and folders show their thickness with a 2px solid bottom edge in their own darker tone, never a colored offset block.

**The Lit-From-Above Rule.** Every steel surface carries a top highlight and a downward gradient; flat grey steel is a defect.

## Shapes

Corners are hard and small: 2px on controls (buttons, chips, send-via options, holders, hints, pile tops), 3px on sheets and steel faces (ficha, caption cards, readout, form, record table, drawers, plates, slides viewport), 6px only on folder and filing-tab silhouettes (`6px 6px 0 0` for tabs, `0 6px 6px 6px` for the folder whose tab sits top-left). Circles are reserved for the lens and its handle cap, the punched hole at the base of the ficha, the FAQ plus/close disc, and the 6px ledger dot. Drawer pulls are half-round (`0 0 30px 30px`). Form fields have no box at all: just a 1.5px underline.

## Components

### Buttons
Tactile and decisive, like a key on a steel desk.
- **Shape:** squared (2px), 48px min height (44px in the nav), 22px side padding, Archivo 600 15px, optional trailing arrow that nudges 3px right on hover.
- **Primary (yellow):** on-yellow text on yellow, primary press shadow; hover lifts 2px and brightens; active presses flat. Only for the conversion path.
- **Secondary (outline):** transparent with a 1.5px inset graphite ring and graphite text; hover fills graphite with white text. Used on paper.
- **Focus:** 2px solid outline, 3px offset, yellow on paper and card-paper on steel.

### Drawer Wall + Lens (signature)
The hero background: a full-bleed grid of steel drawer faces, each with a metal label holder (gradient frame), a paper tag in condensed uppercase, and a half-round pull. A few drawers slide open at a time (shuffled every ~1.7s at rest, also on hover), revealing a strip of filed paper edges inside. A 316px lens ring (220px mobile) with a 45° handle sweeps a five-point path over 26s on `cubic-bezier(.45,0,.55,1)`; inside the rim a duplicate wall is clip-pathed and scaled 1.32x, brightened, with its tags turned yellow: the mention found. Reduced motion parks the lens at 76% / 44%. On scroll the wall scales and fades back (to 42% opacity when no video is supplied).

### Index Card (Ficha)
The hero card and the grammar for every paper object. Card paper, 3px corners, max 600px, ruled with pale-blue lines every 32px below a 72px clean head, a 2px yellow head rule at 70px, a punched 22px hole centered at the bottom, a thickness edge and long lift shadow. Footer in labels ("Ficha nº 155.240 · Arquivo desde 1996"). Rises in with a slight -1.2° rotation over 1.2s. On scroll it lifts 60px, blurs to 6px and fades out.

### Stamp
A rubber stamp in yellow: 2.5–3px yellow border with an inner double ring, condensed uppercase label with a larger bold word ("Arquivado", "Recebido"), multiply blend, rotated 7° or -9°. Enters with a scale-down from 1.9–2.2x on the overshoot curve. Optional synthesized thud when sound is on.

### Drawer Caption Cards
Paper cards (Gaveta 01–04: Leitura, Volume, Revisão, Entrega) that replace each other as the hero scrolls: Bodoni title over a 2px yellow underline, lead copy, a label footer over a paper-line divider. Incoming cards rise from 28px and unblur from 8px; outgoing cards exit upward.

### Manila Folder (Pasta)
The "Sobre" section: a manila plane with a faint fibre texture, holding a lighter folder with a top-left tab labelled in folder ink. Inside, Bodoni headline, 18px body, and a definition list of three dividers (Cobertura, Precisão, Discrição) ruled in translucent folder ink. A 4:5 media frame on graphite shows a supplied loop video, or falls back to drifting paper sheets with a yellow highlighter stroke.

### Paper Piles (Pilhas)
The volume chart: 12 monthly piles, each a button whose fill is a repeating stack of paper edges (light sheet, grey edge, graphite gap). Piles grow from the baseline with `scaleY` on the out-expo curve when the section enters; at rest they are dimmed to 72% brightness. Hover or selection brightens the pile and the active one swaps its edge line to yellow. A paper readout card with a yellow top border shows the month and the figure in Bodoni tabular numerals.

### Clip Record Table
One row of the real report on a paper sheet: condensed uppercase headers over a 2px yellow rule, rows ruled in pale blue, the headline in Bodoni 18px, the brand wrapped in a translucent yellow highlighter band with a 2px yellow underline. Under 640px it becomes labelled grid cells with the headline first.

### Filing Tabs (Abas de fichário)
The media switcher: cabinet tabs with `6px 6px 0 0` tops, tab-rest at rest; the active tab turns card paper, lifts 6px, gets a 1px yellow inset baseline and a yellow icon. The tab card below has a squared top-left corner so it reads as the same sheet. Its list sits under a 2px yellow rule with ruled-blue rows and yellow check icons.

### Process Steps
A vertical rail of numbered steps (Bodoni numerals) beside a sliding viewport of two-panel slides (steel art panel with an oversized raised-steel numeral and a line icon with one yellow stroke; white text panel). Active step: graphite 600 text and a yellow numeral. A 2px yellow progress bar fills over 6s while autoplaying; on tablet the rail becomes a horizontal scroller.

### Outlet Rail
Two marquee rows (48s and 60s reversed, edge-masked, pause on hover) of steel nameplates (Bodoni outlet name plus a label) and outlined chips with a small lens icon. Reduced motion stops and wraps them, dropping the duplicates.

### FAQ
Rows ruled in paper-line, 19px 600 questions with a 32px outlined circular disc. Opening rotates the plus 45° into a filled yellow close disc; answers fade up 6px. One open at a time.

### Ficha Form
The contact form as a request ficha: card paper, 3px corners, form lift shadow, a label header ("Ficha de solicitação" in Bodoni plus a tabular "Nº" counter) above a 2px yellow head rule. Fields are borderless with a 1.5px field-stroke underline, labels at 12px, yellow caret; focus thickens the underline to yellow (1.5px plus a 1.5px shadow); invalid uses the same yellow underline and a deep-yellow message. "Enviar por" is a pair of squared option pills (graphite fill when selected). On submit a "Recebido" stamp hits the card and a white status note offers the WhatsApp or e-mail link.

### Navigation
A sticky 72px steel bar (lit gradient, black bottom border, inset highlight, soft drop shadow): symbol plus "lupa" in Bodoni 30px over "Clipping" in wide spaced label, mute links that turn white on hover, an optional sound toggle (off by default; yellow border when on), and the yellow "Pedir proposta" button. Under 1080px links drop into a full-width steel panel behind a 44px menu button; Escape closes it.

### Ledger Strip
A steel strip pinned to the hero's bottom: labels in mute with white tabular figures, a yellow dot before the first. Two-column grid on mobile.

## Do's and Don'ts

### Do:
- **Do** name every new section as an archive object (ficha, gaveta, pasta, pilha, aba, carimbo) before designing it.
- **Do** keep yellow to lines, marks, stamps, the active peer and the single primary button (The Highlighter Rule).
- **Do** give paper objects their 2px thickness edge, a long negatively spread shadow, and a yellow head rule when they are a ficha.
- **Do** light steel from above: gradient plus 1px top highlight and bottom inset.
- **Do** animate paper and metal on `cubic-bezier(.16,1,.3,1)` (0.5–1.2s) and stamps on `cubic-bezier(.2,1.6,.4,1)` (0.45–0.55s).
- **Do** provide a still, fully legible state for every motion under `prefers-reduced-motion`, including a parked lens and grown piles.
- **Do** use tabular lining numerals for counts, dates, CM and R$ values.
- **Do** keep form fields as underlines on paper with labels above, never boxed inputs.

### Don't:
- **Don't** fill a section, panel or card with yellow, or use it for a second color role such as a category or a hover tint on non-active peers.
- **Don't** add a second accent hue; manila is a material plane, not an accent.
- **Don't** set body copy, buttons or labels in Bodoni Moda, or headlines in Archivo.
- **Don't** round corners beyond 3px on sheets and controls; 6px belongs to folder and tab silhouettes only.
- **Don't** use flat untextured grey for steel or pure white for paper planes (white is reserved for the slide text panel and the form's status note).
- **Don't** stack an uppercase label above a section headline as a kicker; labels live on objects.
- **Don't** introduce a SaaS hero-plus-feature-card grid; every block is an archive object.
