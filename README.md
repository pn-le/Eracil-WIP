# Eracil

**The stylus that erases like a pencil.** Write with the tip. Flip to erase. No buttons, no gestures, no charging.

Eracil (working product name; previously "Pencil²") is a battery-free digital stylus built on Wacom EMR that is, as far as the hand can tell, a #2 pencil: hexagonal anti-roll body, pencil weight and balance, textured nib, and a pressure-sensitive rubber eraser on the tail. It works out of the box — no pairing, no app, no battery — on EMR hosts like Samsung Galaxy Tab, reMarkable, Onyx Boox, and Kindle Scribe.

## Why

Every mainstream stylus makes erasing a *mode* — double-tap gestures that misfire, barrel buttons pressed by accident, tool-palette hunting. The wooden pencil solved this in 1858: flip it. Both Microsoft (2014) and Wacom (2022) removed the flip eraser from their pens, faced backlash, and reinstated it. Nobody removes-then-restores a feature twice unless users demand it.

## Docs

| Doc | What it is |
|---|---|
| [PRD](docs/PRD.md) | Product requirements — goals, specs, milestones, risks (v1.0, Aug 2026) |
| [Research report](docs/research-report.md) | Competitive landscape, patents/FTO, platform constraints, market sizing |
| [Product concept](docs/product-concept.md) | Original concept doc (pre-EMR decision — superseded by the PRD where they conflict) |
| [Pitch deck](docs/pitch/Pencil2_Pitch.pptx) | 10-slide pitch (New Venture Competition) |
| [Mockup](docs/assets/mockup.svg) | Product mockup |
| [M0 prototype plan](docs/m0-prototype-plan.md) | Teardown checklist, shell targets, host test matrix, "flip just works" test script |

## Code

- [`web/`](web/) — M1 landing page + waitlist (Next.js, Tailwind, shadcn/ui, Supabase). See [web/README.md](web/README.md) to run it.

## Status

**M0 — feel prototype** (current): tear down a $25 commodity EMR pen (King Write MR05), design and 3D-print a hex pencil shell around its internals, verify flip-to-erase on Galaxy Tab and reMarkable.

Roadmap: M0 feel prototype → M1 validation (landing page, demo video, user tests) → M2 design for manufacture → M3 pilot run of 250–500 units. Details in the [PRD](docs/PRD.md#6-milestones).

---

Phillips Le · Boston University · phillipsle997@gmail.com
