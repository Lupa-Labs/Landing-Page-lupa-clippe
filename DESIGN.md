---
name: Lupa Clipping
description: A press-clipping archive you walk into. Steel drawers, index cards, manila folders, and one carmine mark for the mention found.
colors:
  carmine: "#B3162B"
  carmine-hover: "#C21A31"
  carmine-deep: "#8E1022"
  graphite: "#1B1C1F"
  graphite-2: "#2A2C30"
  graphite-3: "#3A3D42"
  void: "#0B0C0D"
  footer-black: "#0E0F11"
  card-paper: "#F1F2EE"
  card-paper-2: "#E4E5E2"
  tab-rest: "#CFD1CC"
  hairline: "#DADCD7"
  paper-line: "#C9CBC6"
  ruled-blue: "#B9CCE0"
  manila: "#C9A46A"
  manila-light: "#D7B57D"
  manila-deep: "#A9854C"
  folder-ink: "#3A2E18"
  folder-body: "#2B261D"
  ink-2: "#2E3034"
  ink-3: "#55585E"
  graphite-label: "#45484D"
  field-stroke: "#8B8E93"
  mute: "#A9ACB2"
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
    backgroundColor: "{colors.carmine}"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.carmine-hover}"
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
    backgroundColor: "{colors.manila-light}"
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

# Design System: Lupa Clipping

## Overview

**Creative North Star: "The Clipping Archive (Arquivo de Recortes)"**

The page is a press-clipping archive you walk into. Every surface is an archive object: a graphite steel wall of drawers swept by a magnifying lens, index cards (fichas) on ruled paper, a manila folder (pasta manila), paper piles (pilhas) that measure volume, filing-cabinet tabs, rubber stamps, a ficha form. Nothing on the page is a generic SaaS hero or feature grid; if a new section cannot be named as an object you would find in a clipping office, it does not belong yet.

Material carries the mood. Dark brushed steel (graphite with top-lit bevels) holds the paper; paper is cool off-white with pale-blue rules; manila is the one warm plane. Typography is editorial: Bodoni Moda speaks the headlines like a magazine masthead, condensed uppercase Archivo files the labels like typed index tabs. The single carmine is the highlighter pen: it marks the mention found, the active item, and the one thing to do.

Motion is physical and calm. Paper rises and settles on a long out-expo curve; drawers slide out; stamps hit with overshoot; the lens drifts on a slow sine. Everything has a still, fully legible reduced-motion state. The visual world comes from the user's own Claude Design model ("Lupa Clipping, nova identidade" + landing page); this built page is now the authority.

**Key Characteristics:**
- Graphite steel planes hold paper objects; paper is never floating on nothing.
- One carmine (#B3162B) as mark, never as surface.
- Bodoni Moda headlines, condensed uppercase Archivo labels, wide Archivo only for the "Clipping" sub-wordmark.
- Hard, small corners (2px controls, 3px sheets, 6px folder tabs).
- Physical depth: bevels, paper edges, long soft drop shadows.
- Motion grammar: `cubic-bezier(.16,1,.3,1)` for paper and metal, overshoot `cubic-bezier(.2,1.6,.4,1)` for stamps.

## Colors

Graphite steel and cool index-card paper, one warm manila plane, and a single carmine that marks what was found.

### Primary
- **Mention Carmine** (`carmine`): the highlighter. The middle line inside the lens symbol, the `<em>` word in the hero H1, the `<mark>` on the brand name in the clip record, the red head rule on every ficha, stamps ("Arquivado", "Recebido"), the active step number, the active tab icon, the open FAQ disc, the selected volume pile, the hero scroll scrubber, focus rings on paper, and the primary action button ("Pedir proposta", "Enviar ficha").
- **Pressed Carmine** (`carmine-hover`): hover state of the primary button only.
- **Deep Carmine** (`carmine-deep`): form error text on paper, where the brighter carmine would read as decoration rather than a message.

### Neutral (steel)
- **Graphite Steel** (`graphite`): main page plane, nav, volume and contact sections; also the primary text color on paper.
- **Raised Steel** (`graphite-2`): the coverage section and ledger strip; the oversized step numerals on process art.
- **Drawer Edge** (`graphite-3`): hairlines and dividers on steel (contact facts, volume baseline, sound and menu button borders) and inactive filing-tab text.
- **Void** (`void`): the shadow behind the drawer wall and page background.
- **Footer Black** (`footer-black`): the footer plane and the punched hole on the index card.
- **Steel Mute** (`mute`): secondary text and labels on steel (nav links, ledger, month labels, notes).

### Neutral (paper)
- **Index-Card Paper** (`card-paper`): every paper object (ficha, caption cards, readout, record table, form, active filing tab) and light text on steel.
- **Second Sheet** (`card-paper-2`): the media section plane, so the active tab card reads as lifted from the drawer.
- **Tab Rest** (`tab-rest`): inactive filing tabs.
- **Hairline** (`hairline`): slide borders, process progress track, success-note keyline.
- **Paper Line** (`paper-line`): dividers on paper, the 2px paper-thickness edge under the ficha.
- **Ruled Blue** (`ruled-blue`): the pale-blue ruling on index cards (32px pitch) and row rules in the record table and media list.
- **Body Ink / Note Ink** (`ink-2`, `ink-3`): body copy and footnotes/labels on paper.
- **Graphite Label** (`graphite-label`): form labels, legends, subheads on light sections, scrollbar thumb tone.
- **Field Stroke** (`field-stroke`): the underline of an unfocused ficha field and unselected send-via options.

### Tertiary (manila)
- **Manila** (`manila`): the "Sobre" section plane, with a faint paper-fibre texture.
- **Folder Face** (`manila-light`): the folder itself and its tab.
- **Folder Edge** (`manila-deep`): the 2px folder thickness edge.
- **Folder Ink / Folder Body** (`folder-ink`, `folder-body`): labels and body text printed on manila.

### Named Rules
**The Highlighter Rule.** Carmine is a mark, never a surface. It appears as lines (2px head rules, underlines, borders), small fills (stamps, dots, a 32px disc, the selected pile ruling, the primary button) and type, and nothing larger. If carmine would fill a section, card or panel, the design is wrong.

**The Found-Item Rule.** Inside any set of peers (steps, tabs, piles, FAQ items, drawers under the lens), only the active or found one turns carmine. Inactive peers stay graphite or mute. The lens symbol encodes this: three lines of text, only the middle one carmine.

**The One Action Rule.** The carmine button is reserved for the single conversion path (open a proposal request / send the ficha). Every other button is the graphite outline secondary or a plain text control.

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
- **Primary press** (`0 2px 0 rgba(0,0,0,.35), 0 10px 24px -8px rgba(0,0,0,.5)`; hover `0 4px 0 …, 0 16px 30px -10px …`): the carmine button's physical key.
- **Lens ring** (`0 0 0 10px #2B2D31, 0 0 0 11px #5A5E64, inset 0 2px 0 rgba(255,255,255,.18), 0 30px 50px rgba(0,0,0,.6)`): the magnifier's metal rim.
- **Stamp ring** (`inset 0 0 0 2px paper, inset 0 0 0 4px carmine` over a carmine border, `mix-blend-mode: multiply`): the double-ruled rubber stamp.

### Named Rules
**The Thickness Rule.** Paper and folders show their thickness with a 2px solid bottom edge in their own darker tone, never a colored offset block.

**The Lit-From-Above Rule.** Every steel surface carries a top highlight and a downward gradient; flat grey steel is a defect.

## Shapes

Corners are hard and small: 2px on controls (buttons, chips, send-via options, holders, hints, pile tops), 3px on sheets and steel faces (ficha, caption cards, readout, form, record table, drawers, plates, slides viewport), 6px only on folder and filing-tab silhouettes (`6px 6px 0 0` for tabs, `0 6px 6px 6px` for the folder whose tab sits top-left). Circles are reserved for the lens and its handle cap, the punched hole at the base of the ficha, the FAQ plus/close disc, and the 6px ledger dot. Drawer pulls are half-round (`0 0 30px 30px`). Form fields have no box at all: just a 1.5px underline.

## Components

### Buttons
Tactile and decisive, like a key on a steel desk.
- **Shape:** squared (2px), 48px min height (44px in the nav), 22px side padding, Archivo 600 15px, optional trailing arrow that nudges 3px right on hover.
- **Primary (carmine):** white text on carmine, primary press shadow; hover lifts 2px and brightens; active presses flat. Only for the conversion path.
- **Secondary (outline):** transparent with a 1.5px inset graphite ring and graphite text; hover fills graphite with white text. Used on paper.
- **Focus:** 2px solid outline, 3px offset, carmine on paper and card-paper on steel.

### Drawer Wall + Lens (signature)
The hero background: a full-bleed grid of steel drawer faces, each with a metal label holder (gradient frame), a paper tag in condensed uppercase, and a half-round pull. A few drawers slide open at a time (shuffled every ~1.7s at rest, also on hover), revealing a strip of filed paper edges inside. A 316px lens ring (220px mobile) with a 45° handle sweeps a five-point path over 26s on `cubic-bezier(.45,0,.55,1)`; inside the rim a duplicate wall is clip-pathed and scaled 1.32x, brightened, with its tags turned carmine: the mention found. Reduced motion parks the lens at 76% / 44%. On scroll the wall scales and fades back (to 42% opacity when no video is supplied).

### Index Card (Ficha)
The hero card and the grammar for every paper object. Card paper, 3px corners, max 600px, ruled with pale-blue lines every 32px below a 72px clean head, a 2px carmine head rule at 70px, a punched 22px hole centered at the bottom, a thickness edge and long lift shadow. Footer in labels ("Ficha nº 155.240 · Arquivo desde 1996"). Rises in with a slight -1.2° rotation over 1.2s. On scroll it lifts 60px, blurs to 6px and fades out.

### Stamp
A rubber stamp in carmine: 2.5–3px carmine border with an inner double ring, condensed uppercase label with a larger bold word ("Arquivado", "Recebido"), multiply blend, rotated 7° or -9°. Enters with a scale-down from 1.9–2.2x on the overshoot curve. Optional synthesized thud when sound is on.

### Drawer Caption Cards
Paper cards (Gaveta 01–04: Leitura, Volume, Revisão, Entrega) that replace each other as the hero scrolls: Bodoni title over a 2px carmine underline, lead copy, a label footer over a paper-line divider. Incoming cards rise from 28px and unblur from 8px; outgoing cards exit upward.

### Manila Folder (Pasta)
The "Sobre" section: a manila plane with a faint fibre texture, holding a lighter folder with a top-left tab labelled in folder ink. Inside, Bodoni headline, 18px body, and a definition list of three dividers (Cobertura, Precisão, Discrição) ruled in translucent folder ink. A 4:5 media frame on graphite shows a supplied loop video, or falls back to drifting paper sheets with a carmine highlighter stroke.

### Paper Piles (Pilhas)
The volume chart: 12 monthly piles, each a button whose fill is a repeating stack of paper edges (light sheet, grey edge, graphite gap). Piles grow from the baseline with `scaleY` on the out-expo curve when the section enters; at rest they are dimmed to 72% brightness. Hover or selection brightens the pile and the active one swaps its edge line to carmine. A paper readout card with a carmine top border shows the month and the figure in Bodoni tabular numerals.

### Clip Record Table
One row of the real report on a paper sheet: condensed uppercase headers over a 2px carmine rule, rows ruled in pale blue, the headline in Bodoni 18px, the brand wrapped in a translucent carmine highlighter band with a 2px carmine underline. Under 640px it becomes labelled grid cells with the headline first.

### Filing Tabs (Abas de fichário)
The media switcher: cabinet tabs with `6px 6px 0 0` tops, tab-rest at rest; the active tab turns card paper, lifts 6px, gets a 1px carmine inset baseline and a carmine icon. The tab card below has a squared top-left corner so it reads as the same sheet. Its list sits under a 2px carmine rule with ruled-blue rows and carmine check icons.

### Process Steps
A vertical rail of numbered steps (Bodoni numerals) beside a sliding viewport of two-panel slides (steel art panel with an oversized raised-steel numeral and a line icon with one carmine stroke; white text panel). Active step: graphite 600 text and a carmine numeral. A 2px carmine progress bar fills over 6s while autoplaying; on tablet the rail becomes a horizontal scroller.

### Outlet Rail
Two marquee rows (48s and 60s reversed, edge-masked, pause on hover) of steel nameplates (Bodoni outlet name plus a label) and outlined chips with a small lens icon. Reduced motion stops and wraps them, dropping the duplicates.

### FAQ
Rows ruled in paper-line, 19px 600 questions with a 32px outlined circular disc. Opening rotates the plus 45° into a filled carmine close disc; answers fade up 6px. One open at a time.

### Ficha Form
The contact form as a request ficha: card paper, 3px corners, form lift shadow, a label header ("Ficha de solicitação" in Bodoni plus a tabular "Nº" counter) above a 2px carmine head rule. Fields are borderless with a 1.5px field-stroke underline, labels at 12px, carmine caret; focus thickens the underline to carmine (1.5px plus a 1.5px shadow); invalid uses the same carmine underline and a deep-carmine message. "Enviar por" is a pair of squared option pills (graphite fill when selected). On submit a "Recebido" stamp hits the card and a white status note offers the WhatsApp or e-mail link.

### Navigation
A sticky 72px steel bar (lit gradient, black bottom border, inset highlight, soft drop shadow): symbol plus "lupa" in Bodoni 30px over "Clipping" in wide spaced label, mute links that turn white on hover, an optional sound toggle (off by default; carmine border when on), and the carmine "Pedir proposta" button. Under 1080px links drop into a full-width steel panel behind a 44px menu button; Escape closes it.

### Ledger Strip
A steel strip pinned to the hero's bottom: labels in mute with white tabular figures, a carmine dot before the first. Two-column grid on mobile.

## Do's and Don'ts

### Do:
- **Do** name every new section as an archive object (ficha, gaveta, pasta, pilha, aba, carimbo) before designing it.
- **Do** keep carmine to lines, marks, stamps, the active peer and the single primary button (The Highlighter Rule).
- **Do** give paper objects their 2px thickness edge, a long negatively spread shadow, and a carmine head rule when they are a ficha.
- **Do** light steel from above: gradient plus 1px top highlight and bottom inset.
- **Do** animate paper and metal on `cubic-bezier(.16,1,.3,1)` (0.5–1.2s) and stamps on `cubic-bezier(.2,1.6,.4,1)` (0.45–0.55s).
- **Do** provide a still, fully legible state for every motion under `prefers-reduced-motion`, including a parked lens and grown piles.
- **Do** use tabular lining numerals for counts, dates, CM and R$ values.
- **Do** keep form fields as underlines on paper with labels above, never boxed inputs.

### Don't:
- **Don't** fill a section, panel or card with carmine, or use it for a second color role such as a category or a hover tint on non-active peers.
- **Don't** add a second accent hue; manila is a material plane, not an accent.
- **Don't** set body copy, buttons or labels in Bodoni Moda, or headlines in Archivo.
- **Don't** round corners beyond 3px on sheets and controls; 6px belongs to folder and tab silhouettes only.
- **Don't** use flat untextured grey for steel or pure white for paper planes (white is reserved for the slide text panel and the form's status note).
- **Don't** stack an uppercase label above a section headline as a kicker; labels live on objects.
- **Don't** introduce a SaaS hero-plus-feature-card grid; every block is an archive object.
