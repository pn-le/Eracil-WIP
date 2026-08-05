# M0 — Feel Prototype Plan

**Goal (from [PRD §6](PRD.md#6-milestones)):** a 3D-printed hex pencil that writes and flip-erases on a Galaxy Tab, and 5 people who try it say the flip "just works." Budget <$100.

## Parts list

| Item | Est. cost | Notes |
|---|---|---|
| King Write MR05 EMR pen | ~$25 | Donor internals — 4,096-level pressure both ends (Amazon) |
| Spare MR05 (backup) | ~$25 | Teardowns break things; optional but recommended |
| Used Galaxy Tab S6 Lite / borrow S9 | ~$0–40 | Primary EMR host |
| Borrowed reMarkable 2 / Boox | $0 | Second host family (BU friends, subreddit) |
| PLA/PETG filament, 3D print access | ~$5 | BU EPIC / Innovate@BU makerspace |
| Calipers, hobby knife, spudger | have/borrow | For teardown + measurement |

## Teardown checklist (MR05)

1. Photograph exterior; measure length, diameter, weight, balance point before opening.
2. Remove nib and eraser cap; check both are friction-fit consumables.
3. Split barrel (heat gun on low if glued) — work from the seam, not the coil ends.
4. Document: nib-side LC coil assembly position, tail-side coil position, ferrite core dimensions, flex/PCB length. Photograph everything with calipers in frame.
5. Measure minimum internal bore the assemblies need — this sets the hex shell's inner diameter.
6. Reassemble loose internals and verify both ends still register on the Galaxy Tab **before** designing the shell around them.

## Shell design targets (from PRD §5.1)

- Hex cross-section, 8.5 mm across flats (±0.5) — print test rings at 8.0/8.5/9.0 first.
- Length 170–180 mm; balance point 45–50% from nib — add brass rod/washer ballast if internals sit tail-heavy.
- Target 16–20 g assembled; weigh printed shell + internals + ballast.
- Two-piece shell (clamshell or threaded tail) so internals stay serviceable.
- Nib and eraser openings match MR05 stock consumables.

## Host compatibility matrix (EL-4)

Record for each host: writes ✓/✗, eraser recognized as eraser tool ✓/✗, eraser pressure (soft vs. hard strokes visibly differ) ✓/✗, felt latency acceptable ✓/✗.

| Host | Writes | Eraser tool | Eraser pressure | Latency OK |
|---|---|---|---|---|
| Galaxy Tab S9/S10 (Samsung Notes) | | | | |
| Galaxy Tab (GoodNotes/Krita) | | | | |
| reMarkable 2 | | | | |
| reMarkable Paper Pro | | | | |
| Onyx Boox Note/Tab | | | | |
| Kindle Scribe | | | | |
| Huion (any EMR model) | | | | |
| XP-Pen (any EMR model) | | | | |

M0 pass bar: Galaxy Tab + one of reMarkable/Boox fully ✓. Full matrix is an M2 (EL-4) requirement.

## Flip "just works" test (n=5)

Script per tester (~5 min):

1. Hand them the prototype and a Galaxy Tab in Samsung Notes. Say only: *"Take some notes."* No mention of the eraser.
2. Observe: do they flip unprompted when they make a mistake? (Record yes/no.)
3. If they don't flip within 2 min, say: *"It works like a pencil."* Record whether that's enough.
4. Ask afterward: "Erase something soft, then erase something hard." Does pressure behave as they expect?
5. Final question: *"Would you use this over your current stylus/eraser method?"* and why.

**Acceptance: 5/5 say the flip "just works"** (flipped unprompted, or immediately after the pencil hint, with no confusion).

## Exit criteria → M1

- [ ] Printed hex pencil writes + flip-erases on Galaxy Tab
- [ ] Verified on a second host family (reMarkable or Boox)
- [ ] 5/5 testers: flip "just works"
- [ ] Weight/balance within PRD ID-2 range (or documented deviation + why)
- [ ] Photos/video captured for the M1 landing page and demo
