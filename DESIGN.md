---
name: coding-skill 메뉴판
description: A Korean snack-bar wall menu board for the owner's agent skills; categories are plates, skills are menu items, the GitHub link sits where the price would.
colors:
  wall: "#C8321A"
  sign: "#A92812"
  mustard: "#FFD23F"
  mustard-press: "#FFC414"
  mustard-ink: "#1A1410"
  stamp: "#C8321A"
  bulb: "#FFE2B8"
  plate: "#FFFFFF"
  plate-2: "#FBF3EE"
  paper: "#FFF8E6"
  ink: "#1A1410"
  ink-2: "#5C4B43"
  field-hint: "#7A655C"
  dot: "#BFAEA5"
  on-wall: "#FFF7F2"
  on-wall-2: "#FFEFE8"
typography:
  display:
    fontFamily: "Black Han Sans, Pretendard Variable, sans-serif"
    fontSize: "clamp(52px, 12vw, 96px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Black Han Sans, Pretendard Variable, sans-serif"
    fontSize: "clamp(34px, 5vw, 48px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Black Han Sans, Pretendard Variable, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  count:
    fontFamily: "Black Han Sans, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    fontFeature: "tnum"
  item-name:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.3
  lede:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label-lg:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "16px"
    fontWeight: 800
  label:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "15px"
    fontWeight: 800
  label-sm:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "14px"
    fontWeight: 800
  micro:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "13px"
    fontWeight: 800
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1
rounded:
  xs: "5px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  slip: "14px"
  pill: "999px"
  circle: "50%"
spacing:
  2xs: "4px"
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  3xl: "48px"
  section: "clamp(36px, 5vw, 60px)"
  gutter: "max(min(4vw, 56px), 16px)"
components:
  signboard:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.on-wall}"
    typography: "{typography.display}"
    padding: "clamp(28px, 5vw, 56px) max(min(4vw, 56px), 16px) 0"
  signboard-lede:
    textColor: "{colors.on-wall-2}"
    typography: "{typography.lede}"
  bulb-strip:
    backgroundColor: "{colors.bulb}"
    height: "24px"
  group-heading:
    textColor: "{colors.on-wall}"
    typography: "{typography.headline}"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "18px 20px 12px"
  plate-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    height: "44px"
  stamp:
    textColor: "{colors.stamp}"
    typography: "{typography.micro}"
    rounded: "{rounded.circle}"
    size: "54px"
  menu-item:
    textColor: "{colors.ink}"
    typography: "{typography.item-name}"
    padding: "12px 0"
  menu-item-hover:
    backgroundColor: "{colors.plate-2}"
    rounded: "{rounded.md}"
  menu-item-desc:
    textColor: "{colors.ink-2}"
    typography: "{typography.body-sm}"
  pick-mark:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.mustard-ink}"
    rounded: "{rounded.sm}"
    size: "22px"
  pick-mark-checked:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.mustard-ink}"
    rounded: "{rounded.sm}"
    size: "22px"
  leader:
    textColor: "{colors.ink-2}"
    height: "3px"
  leader-filled:
    backgroundColor: "{colors.mustard}"
    height: "3px"
  price-tag:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.mustard-ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    width: "86px"
    height: "30px"
    padding: "0 10px"
  price-tag-hover:
    backgroundColor: "{colors.mustard-press}"
  command-code:
    backgroundColor: "{colors.plate-2}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    padding: "4px 6px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.on-wall}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 16px"
  chip-hover:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.mustard-ink}"
  chip-count:
    backgroundColor: "{colors.on-wall}"
    textColor: "{colors.sign}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    padding: "1px 9px"
  chip-count-hover:
    backgroundColor: "{colors.mustard-ink}"
    textColor: "{colors.mustard}"
  search-field:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "50px"
    padding: "0 52px 0 44px"
  search-key-hint:
    backgroundColor: "{colors.plate-2}"
    textColor: "{colors.ink-2}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "5px 8px"
  order-slip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slip}"
    padding: "12px 16px 14px"
    width: "min(760px, calc(100% - 24px))"
  order-slip-count:
    textColor: "{colors.stamp}"
    typography: "{typography.count}"
  button-primary:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.mustard-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.mustard-press}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 16px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "44px"
    padding: "0 16px"
  skip-link:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.mustard-ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
---

# Design System: coding-skill 메뉴판

## Overview

**Creative North Star: "The Snack-Bar Wall Menu"**

The page is the wall of a Korean 분식집. A gochujang-red painted field carries a deeper red signboard across the top, its marquee bulbs lit, and below it white enamel menu plates hang in columns. Categories are plates, skills are menu items, and each item's GitHub link sits where the price would, at the end of a dotted leader. The reader's only question is "which skill, and where is it?", so the field is loud and the plates are calm: everything that is read sits on white enamel or receipt paper, and the red is only ground and signage.

Density is a real menu's: many short lines per plate, names in heavy sans, a one-line description under each, plates flowing like newspaper columns and sized to their content. Interaction borrows the counter: you pick items the way you order, one tap at a time or by dragging a box across several, with a checkbox mark and a leader that fills yellow, and a torn receipt, the 주문서, rides at the bottom of the screen to count the order and copy the links. One yellow, danmuji yellow, belongs to everything you can act on.

The world is painted, so it is light-only; there is no dark theme. It refuses the default docs layout: no sidebar tree, no grey cards, no pale ground.

**Key Characteristics:**
- Loud red field, calm white plates: reading happens only on enamel or paper.
- Hand-painted hangul signage (Black Han Sans) over a calm workhorse sans (Pretendard).
- One control colour, danmuji yellow, for tags, primary buttons, chip hover, selection and text selection.
- Menu grammar: name, dotted leader, price-position link tag.
- State is a mark (checked box, filled leader, 신메뉴 stamp), never a row tint.
- Objects hung on the wall cast soft downward shadows; the paint itself is flat.

## Colors

A two-temperature palette: hot red paint for ground and signage, warm whites for every reading surface, and one danmuji yellow for every control.

### Primary
- **Gochujang Wall** (#C8321A): the page ground behind every board, the scrollbar track, and the search caret. Lamp-white text on it reads about 5:1.
- **Signboard Brick** (#A92812): the masthead band and the browser `theme-color`; also the numerals inside the group-chip badges.

### Secondary
- **Danmuji Yellow** (#FFD23F): the only control colour. Price tags, the primary slip button, chip hover fill, the checked pick box, the filled leader, the skip link, text selection, the scrollbar thumb, and the focus ring wherever the ground is red (3.7:1 on the wall, 4.9:1 on the signboard). Ink on it reads 12.6:1.
- **Pressed Danmuji** (#FFC414): hover for the price tag and the primary button. Never a resting colour.
- **Danmuji Ink** (#1A1410): the ink paired with yellow: tag labels, button labels, the check glyph, the checked box border.

### Tertiary
- **Stamp Red** (#C8321A): the same paint as the wall, named apart because on white it reads as stamped ink: the 신메뉴 stamp ring and lettering (5.4:1 on white) and the slip's count numeral (about 5:1 on paper).
- **Bulb Glow** (#FFE2B8): the marquee bulbs under the signboard, nothing else. It is lamp light, not a control, so it is deliberately not danmuji yellow.

### Neutral
- **Enamel White** (#FFFFFF): menu plates and the search field.
- **Warm Enamel** (#FBF3EE): the pick row's hover warmth, command chips, the "/" key cap, the manual-copy box.
- **Receipt Paper** (#FFF8E6): the order slip only; it is a different material from the plates.
- **Signpaint Black** (#1A1410): all text on plates and paper (18.2:1 on white), the 3px rule under plate titles, the secondary button's outline, and the focus ring on light surfaces.
- **Soy Brown** (#5C4B43): descriptions (8.3:1 on white), the empty checkbox border, leader dots, the "필요할 때" note, the key-cap label.
- **Hint Brown** (#7A655C): the search icon and placeholder (5.5:1 on white).
- **Leader Dust** (#BFAEA5): dashed dividers between items and the command-chip border. Non-text only; it reads 2.1:1 on white.
- **Lamp White** (#FFF7F2): text and outlines on red: the masthead, group headings, chip outlines and labels, the chip badge fill.
- **Blush Lamp** (#FFEFE8): secondary text on red: the lede, group notes, the empty-state line, the footer (4.8:1 on the wall).

### Named Rules
**The One Yellow Rule.** Danmuji yellow is spent only on things you can act on or have acted on: tags, the primary button, chip hover, the checked box, the filled leader, selection and focus on red. Nothing decorative is yellow, and no control is any other hue.

**The Warm Ink Rule.** There is no neutral grey anywhere. Every secondary tone comes from the soy-brown family on plates and paper, or the blush family on the red; shadows are tinted or black-alpha, never grey fills.

**The Ring Follows the Ground Rule.** Focus is a 3px ring: danmuji yellow on the red field and signboard, signpaint black on enamel and paper, where yellow would read only 1.4:1. The direction asked for yellow everywhere; the build chose legibility, and that choice is the rule.

## Typography

**Display Font:** Black Han Sans (with Pretendard Variable, sans-serif)
**Body Font:** Pretendard Variable (with Pretendard, -apple-system, Apple SD Gothic Neo, Noto Sans KR, sans-serif)
**Label/Mono Font:** ui-monospace (with SFMono-Regular, Menlo, monospace)

**Character:** Black Han Sans is the brush-flat, heavy hangul of a painted shop sign; Pretendard is the calm, even workhorse that carries every name, description and control under it. The pairing is signage over service.

### Hierarchy
- **Display** (Black Han Sans 400, clamp(52px, 12vw, 96px), line-height 1.05, tracking -0.01em): the masthead word only, big enough to be the picture.
- **Headline** (Black Han Sans 400, clamp(34px, 5vw, 48px), 1.05): the two group boards, 사용하는 것 and 사용해볼 것, and the empty-state line 찾는 메뉴가 없어요.
- **Title** (Black Han Sans 400, 24px, 1.05): plate titles, the category names.
- **Count** (Black Han Sans 400, 24px, tabular numerals): the slip's picked-count numeral, in stamp red.
- **Item name** (Pretendard 800, 18px, 1.3): skill names; long repository names may break anywhere rather than overflow.
- **Lede** (Pretendard 400, 17px, 1.55, max 46ch): the one line under the masthead.
- **Body** (Pretendard 400, 16px, 1.55): the base size and the search input.
- **Body small** (Pretendard 400, 15px, 1.5): item descriptions, in soy brown.
- **Caption** (Pretendard 400, 14px): the footer and the slip's picked-names line.
- **Label large** (Pretendard 800, 16px): group chips.
- **Label** (Pretendard 800, 15px): slip buttons.
- **Label small** (Pretendard 800, 14px): price tags and chip count badges, the badges with tabular numerals.
- **Micro** (Pretendard 800, 13px): the 신메뉴 stamp; the "필요할 때" optional note uses the same size at 700.
- **Mono** (ui-monospace 600, 13px, line-height 1): invocation names such as /qa and dogfood, file names, the "/" key cap; the manual-copy box sets it at 13px/1.5.

Korean is set to break between words (`word-break: keep-all`); display lines are balanced and prose lines use pretty wrapping.

### Named Rules
**The Signpaint Rule.** Black Han Sans is signage only: masthead, group boards, plate titles, the empty-state headline and the slip's count numeral. It never sets a skill name, a description or a control label, and it is never synthesised bold; the face has one weight.

**The Two-Weight Rule.** Pretendard runs at 400 for reading and 800 for anything you pick or press (names, chips, tags, buttons, the stamp). The single in-between is the 700 "필요할 때" note.

**The Mono Means Typed Rule.** Monospace appears only for things a person types or pastes: commands, file names, the "/" shortcut, the copy fallback box.

## Layout

Content sits in a centred wrap of at most 1600px with a fluid gutter of max(min(4vw, 56px), 16px), widened to the device's safe-area insets. The signboard is a full-bleed band; its tools row puts the search field (grows from 300px, caps at 520px) and the group chips side by side with a 12px gap, 24px under the lede, and wraps on narrow screens. The bulb strip sits 32px below the tools.

Each group opens with section padding of clamp(36px, 5vw, 60px), a heading row baseline-aligned with its note (gaps 6px by 20px), then 24px of air before the boards. Boards are CSS multi-column, up to four columns at a 290px minimum width with 24px gaps (four-up from about a 1,340px window, three-up down to about 1,020px); plates never split across columns and keep 24px between them, so the board reads four-up on a laptop or wider, three-up on a small laptop, two-up mid-width and one-up on a phone, where the first plate starts inside the first screen.

Inside a plate, a menu item is a four-track grid: the 22px pick box, the name at its natural width, the leader taking the rest, and an 86px column reserved for the price tag, with 10px between tracks. The description starts under the name and runs to the row end. Each plate is a size container; at 240px or narrower the leader drops out and the name takes the line.

The order slip is fixed at the bottom centre, min(760px, 100% − 24px) wide, 12px above the bottom edge or the safe area. The body reserves 150px at the bottom so the slip never covers the last plate. At 600px and below the slip collapses to one column, hides the picked-names line and lets the primary button stretch. Every standalone control keeps a 44px target; anchor jumps leave 16px of scroll padding. On touch-only devices the "/" key cap is hidden.

### Named Rules
**The Menu Board Rule.** Plates flow in columns and size to their content. There is no uniform card grid, no equal-height row and no sidebar; the wall is read top to bottom, column by column.

## Elevation & Depth

A hybrid of flat paint and hung objects. The red field and the signboard are flat; the things hung on them (plates, the search field, the slip) cast soft, downward shadows with negative spread, so they read as objects on a wall rather than glowing panels. Depth rises with how much the object floats: plates lowest, the search field on the sign, the receipt highest because it rides over everything.

### Shadow Vocabulary
- **Plate hang** (`box-shadow: 0 12px 26px -10px rgba(80,14,0,.3)`): every menu plate. The shadow is red-brown because it falls on red paint.
- **Field lift** (`box-shadow: 0 8px 18px -6px rgba(0,0,0,.3)`): the search field on the signboard.
- **Slip float** (`box-shadow: 0 22px 44px -12px rgba(0,0,0,.55)`): the fixed order slip, the deepest shadow in the system.

### Named Rules
**The Hung Plate Rule.** Only objects hung on the wall cast shadows, always offset downward with a soft blur and negative spread. The paint is flat; there are no hard offset shadows, no zero-offset halos and no shadow on hover.

## Shapes

The radius ladder follows the object: 5px for inline command chips, 6px for the pick box and key cap, 8px for plates, the pick row's hover area, the skip link and the copy box, 12px for the search field, 14px for the slip's bottom corners, a full pill for controls, and one true circle for the stamp. The slip's top edge is not rounded but torn: a 9px-tall zigzag of paper teeth on a 10px period.

Lines carry the menu: a heavy 3px signpaint rule under each plate title, a 1px dashed leader-dust rule between items, the 3px dotted leader (1.4px dots every 7px), and the bulb strip's 3.5px lamps every 26px. The 신메뉴 stamp is a double ring (a 2px border plus a 1px outline 2px outside it) turned -12°, set into the head's corner with negative margins so it crowds the title rule like a real rubber stamp.

### Named Rules
**The Pill Means Press Rule.** Full pills (999px) belong only to controls that act, the price tags, group chips and slip buttons, plus the count badges inside the chips. Nothing static is a pill; containers use the 8px to 14px ladder.

## Components

### Signboard
A painted shop sign with its marquee bulbs lit.
- **Band:** signboard brick, full width, top padding clamp(28px, 5vw, 56px).
- **Masthead:** display type in lamp white; the lede follows 12px below in blush lamp.
- **Tools:** the search field and the group chips share one row on the sign's lower edge.
- **Bulb strip:** 24px tall with a 1px rule of blush lamp at 30% alpha along its top, warm bulb-glow lamps repeated across the full width. Decorative and hidden from assistive tech.

### Group Chips (Navigation)
The page's only navigation: two anchor chips to 사용하는 것 and 사용해볼 것, then a third chip without a badge that opens the 출시 전 점검표 page.
- **Style:** transparent pill with a 2px lamp-white border and lamp-white label, 44px tall, 0 16px padding, 8px apart.
- **Count badge:** an inverted pill (lamp white with signboard-brick numerals, tabular) that live-updates with search. Chips that leave the page carry no badge.
- **Hover:** fills danmuji yellow with an ink label; the badge inverts to ink with yellow numerals. Colour eases over 0.2s.
- **Focus:** 3px danmuji ring, 3px offset.

### Search Field
- **Style:** enamel white, no border, 12px radius, 50px tall, field-lift shadow; a 20px stroked magnifier in hint brown 14px from the left; placeholder in hint brown.
- **Caret and focus:** wall-red caret; 3px danmuji ring at 3px offset, because the field sits on the red sign.
- **Key cap:** a "/" cap at the right in mono on warm enamel with a 1px warm border and 6px radius. "/" focuses search from anywhere; Escape clears it. The cap is hidden on touch-only devices.
- **Filtering:** non-matching items hide, then empty plates, then empty groups; the chip counts follow.

### Menu Plate
A white enamel plate hung on the wall.
- **Corner Style:** gently rounded (8px).
- **Background:** enamel white with signpaint text.
- **Shadow Strategy:** plate hang (see Elevation & Depth).
- **Border:** none; the plate's edge is its shadow.
- **Internal Padding:** 18px top, 20px sides, 12px bottom.
- **Head:** the category title in title type, at least 44px tall, 10px above a heavy 3px signpaint rule.

### Menu Item (Leader and Price Tag)
A line on a menu: name, dots, price.
- **Name:** item-name type, followed inline by an optional command chip (mono on warm enamel, 1px leader-dust border, 5px radius, 4px 6px padding) and an optional "필요할 때" note.
- **Leader:** a 3px dotted line in soy brown, aligned to the name's first line, running to the tag column.
- **Description:** body-small in soy brown, 9px below the name, spanning to the end of the row.
- **Divider:** 1px dashed leader dust between items.
- **Pick:** the whole row except the tag is the label for a hidden checkbox. Hover warms the row to warm enamel over 0.2s; keyboard focus draws a 3px signpaint ring.
- **Selected:** the 22px pick box (2px soy-brown border, 6px radius) fills danmuji yellow with an ink border and its ink check pops in (opacity over 0.15s, scale 0.3 to 1 over 0.35s on cubic-bezier(.16,1,.3,1)); the leader fills yellow from the left over 0.55s on the same curve. On hover-capable pointers, hovering previews the leader fill; only selection fills the box. Selections persist across visits.
- **Drag to pick:** with a mouse or pen, pressing anywhere on the menu (not on a price tag) and moving 6px draws a marquee: a 2px dashed ink box with a 30% danmuji fill and 6px radius, kept under the order slip. Every item the box touches takes the opposite of the starting item's state, so a drag that starts on a picked item unpicks; starting on the wall picks. Items outside the box return to where they were when the drag began. Near the top or bottom 56px of the window the page scrolls. Text selection is off during the drag, the release does not toggle the starting item, and the live region says how many were picked or removed. Touch keeps scrolling and is not affected.

### Price Tag
- **Shape:** danmuji pill, 86px wide, 30px tall, 0 10px padding.
- **Content:** "GitHub" plus a 14px stroked arrow, label-small in ink; the full owner/repo is in the title and accessible name.
- **Position:** pinned to the item's top-right, 9px down, so it never collides with the description. An invisible extension brings the hit area to 44px.
- **Hover / Focus:** pressed danmuji; 3px signpaint ring at 2px offset. Opens the repository in a new tab.

### 신메뉴 Stamp
- **Shape:** a 54px circle, double-ringed in stamp red, rotated -12°, overlapping the plate head's corner with negative margins.
- **Type:** micro (800, 13px) in stamp red.
- **Use:** on every plate of the 사용해볼 것 group and nowhere else; it is the board-level state mark.

### Order Slip (주문서)
A torn till receipt that rides at the bottom of the screen.
- **Material:** receipt paper, bottom corners 14px, torn zigzag top edge, slip-float shadow, 12px 16px 14px padding.
- **Count line:** the count numeral in Black Han Sans 24px stamp red, then "개 골랐어요" at 800; under it the picked names in caption soy brown on a single ellipsised line.
- **Actions:** 주소 복사 (primary), 이름까지 복사 (secondary), and a ghost toggle between 보이는 것 전부 고르기 and 비우기.
- **Empty:** the count and copy buttons hide; the names line becomes a 15px instruction.
- **Copy feedback:** the pressed button reads 복사했어요 for 1.6s and a polite live region announces the result. If the clipboard is blocked, a read-only mono box (warm enamel, 2px signpaint border, 8px radius, 96px tall) appears with the text selected.
- **Narrow:** at 600px and below the slip is one column, the names line hides and the primary button stretches.

### Buttons
- **Shape:** full pill (999px), 44px tall, 0 16px padding (0 12px at 600px and below), label type.
- **Primary:** danmuji fill and border, ink label, at least 7.5em wide; hover to pressed danmuji.
- **Secondary:** transparent with a 2px signpaint border and ink label.
- **Ghost:** no border, underlined with a 3px offset.
- **Disabled:** 40% opacity with a not-allowed cursor.
- **Focus:** 3px signpaint ring at 2px offset.
- **On red:** the empty state's 검색 지우기 is a text button in lamp white at 800, underlined with a 3px offset.

### Launch Checklist Page (출시 전 점검표)
A second wall in the same shop, `docs/launch-check.html`: twenty things to check before a vibe-coded site or app goes live.
- **Signboard:** the same band and bulbs; the masthead reads 출시 전 점검표 and the tools row holds one chip, 메뉴판으로, with a 16px back chevron.
- **Plates:** five plates (약관·정책, 개인정보, 정직한 판매, 접근성, 저작권) with no 신메뉴 stamp. Items are menu items without a price tag: a three-track grid (pick box, name, leader to the row end), the description under the name, then a 14px soy-brown line, 맡길 스킬, naming the menu's skills that check that item in ink at 800 (each name kept on one line), or 없음, 직접 확인.
- **Pick:** ticking an item marks it checked, with the same box and leader as the menu; checks persist under their own storage key.
- **Slip:** the count reads N/20 확인했어요, the names line lists what is left, and the primary 요청문 복사 copies a Claude prompt built from the unchecked items (service-info blanks, one line per item, and how to report). It disables when all twenty are checked; 비우기 appears once anything is checked.
- **Footer:** a not-legal-advice note (Korean rules, check other countries separately) and what 맡길 스킬 means.

### Named Rules
**The State Is a Mark Rule.** Selection shows as marks, the checked danmuji box and the filled leader, never as a tinted row; board status shows as the rotated 신메뉴 stamp. Hover may warm a row, but only a mark means chosen.

## Do's and Don'ts

### Do:
- **Do** keep Gochujang Wall (#C8321A) as the page ground and Signboard Brick (#A92812) as the masthead band, and put everything that is read on Enamel White plates or Receipt Paper.
- **Do** put each entry's link in the price position: an 86px danmuji pill tag at the end of a dotted soy-brown leader.
- **Do** mark selection with the danmuji pick box and a leader that fills from the left over 0.55s on cubic-bezier(.16,1,.3,1).
- **Do** switch the focus ring by ground: 3px danmuji on red, 3px signpaint on enamel and paper.
- **Do** keep every standalone control at a 44px target; small tags extend their hit area invisibly. Inline text links inside a sentence are the only exception.
- **Do** theme the browser surfaces from the palette: danmuji text selection, wall-red caret, danmuji-on-red scrollbar, 3px underline offset, tabular numerals for counts.
- **Do** turn every transition off under `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** add a dark theme; the wall is painted, and the page declares `color-scheme: light`.
- **Don't** tint a selected row or recolour its text to show selection; selection is a mark.
- **Don't** use danmuji yellow decoratively or add a second accent; the bulbs are Bulb Glow (#FFE2B8), not the control yellow.
- **Don't** use a danmuji focus ring on white or paper; it reads 1.4:1 there.
- **Don't** set names, descriptions or controls in Black Han Sans, and don't fake a bold of it.
- **Don't** introduce neutral greys; secondary tones come from the soy-brown and blush families.
- **Don't** fall back to the default docs layout: sidebar tree, grey cards, pale ground.
- **Don't** use hard offset (zero-blur) shadows or glows; hung objects cast soft downward shadows only.
