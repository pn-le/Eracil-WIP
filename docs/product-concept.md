# Smart Pencil — Product Concept

**Working name:** Pencil² ("Pencil Squared")
**One-liner:** A digital stylus that behaves exactly like a real pencil — including flipping it over to erase.

## The Idea

Every stylus today makes erasing a mode: tap a button, open a palette, double-tap and hope. A real pencil solved this 160 years ago — you just flip it. Pencil² brings that gesture back. Write with the tip, flip to the eraser end, erase. Zero learning curve.

## Core Features

**Flip-to-erase tip.** Second active tip on the back end, pressure-sensitive, with a soft rubber-textured cap that feels like a real eraser. In art apps it doubles as a blender/smudge tool.

**Pencil-first design.** Hexagonal (or flat-edged) body so it never rolls off the desk. Matte, paint-like finish. Weight and balance matched to a standard #2 pencil (~7g heavier for electronics).

**Real writing feel.** Slightly textured nib for paper-like friction. Tilt support for shading, like angling graphite.

**Simple by default.** No buttons, no gestures to memorize. Pair once, charge magnetically. Battery: target 12+ hrs active use, weeks standby.

## Differentiation

| | Apple Pencil Pro | Wacom Pro Pen | Pencil² |
|---|---|---|---|
| Flip eraser | No | Yes (tablets only) | Yes |
| Works like #2 pencil (shape/feel) | No | No | Yes |
| Pressure-sensitive eraser end | No | Partial | Yes |
| Anti-roll body | No | No | Yes |

Wacom's flip eraser only works on Wacom hardware. Apple has never shipped one. The gap: a mainstream tablet stylus with true flip-to-erase.

## Target User

Students and note-takers first (the people who most miss real pencils), digital artists second (blend/smudge tool), educators and kids third (zero training needed).

## Key Technical Challenges

1. **Dual digitizer tips** — two sensor assemblies raise BOM cost and power draw. Mitigation: eraser end uses a simpler, lower-resolution sensor (erasing needs less precision than drawing).
2. **Platform access** — Apple restricts third-party stylus latency/pairing APIs on iPad. Options: launch on Android/Windows (USI 2.0 / MPP protocols) first, or partner.
3. **Orientation detection** — accelerometer detects flip in <100ms so the switch feels instant.

## Rough Specs (target)

Length 175mm · hex body 8.5mm across flats · ~24g · pressure 4,096 levels both ends · tilt ±60° · BLE 5.3 + USI 2.0 · magnetic charging · replaceable nib and eraser cap.

## Open Questions

- Price point: premium ($99–129) vs. accessible ($49–69)?
- Should the eraser cap physically wear/be consumable (authenticity) or permanent?
- Companion app or fully driverless?
