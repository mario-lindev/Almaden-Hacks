---
name: Almaden Hacks
description: An illustrated event site for a student-run software and hardware hackathon in Almaden Valley.
colors:
  ink: "#151b22"
  charcoal: "#252630"
  charcoal-hover: "#34353e"
  valley-blue: "#203d71"
  foothill-dusk: "#1b2b33"
  slate: "#444d51"
  quiet-slate: "#6b7275"
  paper: "#fdfcf9"
  surface: "#fffefa"
  meadow: "#eff0e6"
  hairline: "#dcded3"
  hairline-strong: "#c4c7bb"
  sky-selection: "#c6d9f1"
  tier-gold: "#c9a54a"
  tier-silver: "#a7aeb3"
  tier-bronze: "#b9825a"
typography:
  display:
    fontFamily: "roc-grotesk, Arial, sans-serif"
    fontSize: "clamp(64px, 8.2vw, 124px)"
    fontWeight: 525
    lineHeight: 0.92
    letterSpacing: "-0.06em"
  headline:
    fontFamily: "roc-grotesk, Arial, sans-serif"
    fontSize: "clamp(38px, 4.6vw, 66px)"
    fontWeight: 550
    lineHeight: 1.04
    letterSpacing: "-0.045em"
  statement:
    fontFamily: "roc-grotesk, Arial, sans-serif"
    fontSize: "clamp(30px, 3.5vw, 54px)"
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: "-0.035em"
  title:
    fontFamily: "roc-grotesk, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 550
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "roc-grotesk, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "roc-grotesk, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 450
    lineHeight: 1.45
  label:
    fontFamily: "roc-grotesk, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 450
    lineHeight: 1.3
  wordmark:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(60px, 12vw, 176px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.04em"
rounded:
  xs: "3px"
  button: "7px"
  tab: "9px"
  tile: "10px"
  card: "14px"
  band: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  wrap: "1320px"
  section: "clamp(84px, 10vw, 144px)"
  stack-sm: "12px"
  stack-md: "24px"
  stack-lg: "48px"
components:
  button-primary:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "13px 22px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.charcoal-hover}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.button}"
    padding: "13px 22px"
    height: "50px"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "13px 22px"
  facts-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "22px 26px"
  sponsor-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "14px 12px"
  experience-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  closing-band:
    backgroundColor: "{colors.foothill-dusk}"
    textColor: "{colors.paper}"
    rounded: "{rounded.band}"
    padding: "96px 88px"
  nav-shell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "12px"
    padding: "8px 9px"
---

# Design System: Almaden Hacks

## Overview

**Creative North Star: "The Valley Field Guide"**

Almaden Hacks reads like a well-made field guide to one Saturday in Almaden Valley: calm editorial pages laid over a single painted landscape. The original illustration (cornflower sky, blue foothills, golden grass, a California oak, three students at a picnic table) carries the whole first screen; everything after it is warm ivory paper, ink-dark type and thin hairlines. Information is clear, plates are framed, and nothing hurries the reader.

Density is generous. Each section takes roughly one screen, headings are large and balanced, and supporting text stays near-black so it is readable on the warm paper. Colour is quiet on purpose: the painting supplies the colour, the interface supplies the order.

Motion is rehearsed, not scattered. The hero enters once on load, one statement paragraph inks in as it scrolls past, and the footer wordmark sets itself letter by letter. Everything else is feedback: presses, lifts, a sliding tab surface and disclosures that ease open.

**Key Characteristics:**
- One painted landscape, only in the hero; the mobile hero uses its own portrait composition so all three students stay visible.
- Roc Grotesk for the interface and headlines; Instrument Serif only for the wordmark and occasional italic emphasis.
- Ivory paper, ink text, hairline borders; one dark band (the closing call) per page.
- Every section on one shared content measure, so left and right edges line up down the page.
- No eyebrow labels above headings, no heading scramble effects, no glass decoration.

## Colors

A warm paper-and-ink palette that lets the painted valley be the only saturated thing on the page.

### Primary
- **Charcoal Ink** (charcoal): the solid action colour; Register and every primary button.

### Secondary
- **Valley Blue** (valley-blue): focus rings and FAQ question hover, borrowed from the painting's foothills. Never a fill.

### Neutral
- **Ink** (ink): headlines, body copy and values.
- **Slate** (slate): supporting paragraphs and answers.
- **Quiet Slate** (quiet-slate): field labels, unselected tabs, captions inside data (never body copy).
- **Paper** (paper): the page ground.
- **Surface** (surface): raised cards: facts card, sponsor tiles, experience panel.
- **Meadow** (meadow): framed plates and quiet panels: the ASCII art frame, the logo belt band, the sponsorship invitation.
- **Hairline** and **Hairline Strong** (hairline, hairline-strong): borders, dividers and resting underlines.
- **Foothill Dusk** (foothill-dusk): the closing band's ground and the footer text colour.
- **Tier swatches** (tier-gold, tier-silver, tier-bronze): small dots that name sponsor tiers; never fills or text.

### Named Rules
**The Painting Owns the Colour Rule.** Saturated colour comes from the illustration and from sponsors' own logos. Interface colour stays in ink, paper and hairline.

**The One Dark Ground Rule.** A page carries one dark band at most, and it is the closing call to act.

## Typography

**Display Font:** Roc Grotesk (with Arial)
**Wordmark Font:** Instrument Serif (with Georgia)

**Character:** A wide, friendly grotesk set tight and large for headlines, paired with a narrow editorial serif that appears only as the signature: the nav wordmark, the footer wordmark and italic emphasis in the closing band and prospectus.

### Hierarchy
- **Display** (display): the hero title only, two lines rising out of line masks.
- **Headline** (headline): section headings, balanced across two lines where possible.
- **Statement** (statement): one large paragraph per page that introduces the event; capped near 22em.
- **Title** (title): fact values, sponsor tier names, FAQ questions at 20px.
- **Lead** (lead): the hero description and panel copy.
- **Body** (body): paragraphs and answers, capped at 62ch.
- **Label** (label): field names in the facts card and countdown units.

### Named Rules
**The Serif Is a Signature Rule.** Instrument Serif marks the name and the occasional italic phrase. It never sets body copy or section headings.

**The No Eyebrow Rule.** No kicker or label above a heading. The heading carries its own weight.

## Layout

Every section sits on one content measure: `min(1320px, 100% - 2 × gutter)` with a gutter of 20 to 72px. The hero is full-bleed; the logo belt is full-bleed; everything else (facts card, statement, experience panel, sponsor tiers, FAQ, closing band, footer) shares the same left and right edges. Section spacing is 84 to 144px.

Order on the home page: hero (title, description, Register and Discord) → event facts card overlapping the hero's foot (date, time, location, live countdown) → statement → software/hardware/teams panel → partners and sponsors (logo belt, tiers, invitation) → FAQ with a sticky heading → closing band → footer wordmark and credits. A separate Our Team page lists the roster by role; a separate Sponsor page carries the prospectus.

Breakpoints at 1050px (facts card becomes 2×2, closing band stacks), 800px (portrait hero, FAQ stacks, tabs compress) and 480px (facts become label/value rows, buttons full width).

## Elevation & Depth

Flat by default. Depth comes from paper versus surface versus meadow tones and from hairline borders. Shadows are soft, offset and rare: the facts card floats on the horizon line, and tiles and buttons lift slightly in response to the pointer.

### Shadow Vocabulary
- **Card float** (`0 18px 40px -28px #151b2240, 0 2px 6px -2px #151b220d`): the facts card resting on the hero.
- **Hover lift** (`0 10px 20px -12px #22251f40`): sponsor tiles under the pointer.
- **Button lift** (`0 6px 16px -6px #17201c4d`): primary button hover.
- **Nav float** (`0 3px 16px rgba(25, 28, 31, .06)`): the floating navigation pill.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadows appear on the one floating card and as a response to state.

## Shapes

Gently rounded rectangles throughout: 7px buttons, 9px tabs, 10px tiles, 14px cards and panels, 16px for the closing band. Hairline (1px) borders define every raised surface. Circles appear only as tier swatches and the pause switch knob.

## Components

### Buttons
- **Shape:** gently rounded (7px), 50px tall.
- **Primary:** Charcoal Ink with surface text, 13px × 22px padding, a trailing arrow icon.
- **Hover / Press:** background lightens, a soft lift shadow appears, the arrow nudges up and right by 2px on pointer devices; on press the button scales to 0.97.
- **Secondary:** paper fill with a mid hairline border; the border darkens to charcoal on hover.
- **Light / Outline-light:** paper-filled and transparent-outline variants, used only on the closing band.

### Facts card
A surface card with four cells (date, time, location, live countdown) divided by hairlines. It overlaps the bottom of the hero by about 116px so the first screen ends on hard facts. Countdown digits roll in when they change.

### Experience panel (signature)
A surface panel with a segmented tab bar (Software, Hardware, Teams). One shared tab surface slides between options on an ease-in-out curve. The panel shows large copy and a Register action on the left and the original live ASCII artwork framed in meadow on the right. Content crossfades with a slight blur on change. Arrow keys, Home and End move between tabs.

### Sponsor tiles and logo belt (signature)
- **Belt:** two full-width rows of logo chips drifting in opposite directions on a meadow band with faded edges; pauses on hover and through a labelled switch; stands still under reduced motion.
- **Tiers:** one row per tier with a swatch dot and name; tile height and logo size step down from Partners to Bronze. Tiles lift 2px under the pointer (the list item stays still as the hover target) and press to 0.98.
- **Invitation:** a meadow panel closing the section with the prospectus and HCB actions.

### FAQ
Native disclosures on hairline rows. The plus icon rotates into a close mark, the answer eases open where the browser supports animating `details` content, and the section heading stays sticky beside the questions on wide screens.

### Navigation
A floating paper pill with the serif wordmark, section links, Our Team, Join Discord and a Register button. The link for the section on screen is marked with a tinted, outlined state. On phones it collapses to a Menu button whose panel grows from the button's corner and closes on Escape.

### Motion
- **Hero entrance:** the painting comes into focus from an 8px blur and 1.05 scale; the title lines rise out of masks; description, actions and the facts card follow. It runs once, the copy is visible if scripts fail, and it is skipped under reduced motion.
- **Statement:** words ink from hairline-strong to ink as the paragraph scrolls through the middle of the screen; under reduced motion it is simply ink.
- **Footer wordmark:** letters rise into place the first time the footer arrives.
- **Easing:** `cubic-bezier(.23, 1, .32, 1)` for entrances and feedback, `cubic-bezier(.77, 0, .175, 1)` for on-screen movement; feedback stays at 160 to 320ms.

## Do's and Don'ts

### Do:
- **Do** keep the painted valley as the hero and the only illustration on the home page.
- **Do** put every section on the shared content measure so edges line up.
- **Do** show hard facts (date, time, place) inside the first screen.
- **Do** give every button, tile and card visible hover and press feedback, gated to pointer devices for movement.
- **Do** keep content visible by default and give every animation a reduced-motion path.
- **Do** keep all event descriptions, FAQs, sponsor data, outbound links and footer credits factual; mark nothing as confirmed that is not.

### Don't:
- **Don't** add eyebrow labels, section numbers or heading scramble effects.
- **Don't** fade in every section on scroll; the page has one statement moment and one footer moment.
- **Don't** use Unicode glyphs or emoji as icons; use the shared stroke icon set.
- **Don't** add a second dark band or saturated interface colour.
- **Don't** invent venues, schedules, prizes or other event commitments.
- **Don't** embed the Luma checkout; Register and Discord open in new tabs.
