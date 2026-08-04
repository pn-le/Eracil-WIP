# Pencil² — Product Requirements Document

**Owner:** Phillips Le
**Version:** 1.0 — August 4, 2026
**Status:** Concept → prototype phase
**Companion docs:** [`product-concept.md`](product-concept.md), [`research-report.md`](research-report.md) (cited findings), [`assets/mockup.svg`](assets/mockup.svg)
**Audience:** Written to guide prototyping, competition pitches, and any future engineering partner. Requirements use MUST / SHOULD / MAY.

---

## 1. Problem

Every mainstream stylus makes erasing a *mode*: double-tap gestures that misfire (Apple Pencil), barrel buttons that get pressed by accident (S Pen, Lenovo), or tool-palette hunting. A wooden #2 pencil solved this in 1858 — flip it. The gesture is pre-installed in everyone's muscle memory, yet no mainstream pencil-shaped stylus offers it with a pressure-sensitive eraser.

Evidence this matters (see Research Report §1): both Microsoft (2014) and Wacom (2022) removed the flip eraser from their pens, faced user backlash, and reinstated it. Nobody removes-then-restores a feature twice in an industry unless users demand it.

## 2. Solution

Pencil² is a digital stylus that is, as far as the hand can tell, a #2 pencil: hexagonal anti-roll body, pencil weight and balance, textured nib — and a pressure-sensitive rubber eraser on the tail. Write with the tip; flip to erase. No buttons, no gestures, no charging.

**Architecture decision: Wacom EMR (electromagnetic resonance).** Rationale:

1. Battery-free — the pen is powered by the host screen's EM field. "A real pencil has no charger" is both a spec and the marketing line.
2. Dual-end pressure is native: the eraser is a second passive LC resonant circuit (~$2–5 incremental BOM), and commodity EMR pens with 4,096-level pressure on both ends already retail at $20–30 (King Write MR05).
3. Wacom's foundational EMR and eraser-end patents (US 4,878,553; US 5,793,360) are expired, and Wacom actively licenses pen-only makers — LAMY, STAEDTLER, and Kaweco all ship EMR pens today.
4. Ready host base: Samsung Galaxy Tab, reMarkable, Onyx Boox, Kindle Scribe, Huion/XP-Pen tablets.

**Explicit non-target: iPad.** Apple's protocol is closed; no third party gets pressure (even licensed Logitech Crayon doesn't). FiftyThree's Pencil — this exact concept for iPad, 2013 — died on that hill. (Research Report §3.)

## 3. Goals / Non-Goals

**Goals**

1. Flip-to-erase that feels instant and physical: eraser contact recognized by the host in <50 ms, pressure-sensitive (≥1,024 levels) so soft/hard erasing works.
2. Indistinguishable-from-pencil ergonomics: hex body 8–9 mm across flats, 17–19 g, balance point at 45–50% of length (match a fresh #2 with eraser).
3. Works out-of-box, no pairing, no app, no battery, on ≥3 EMR host families (Galaxy Tab, reMarkable, Boox).
4. Retail target $59–79 — above commodity clones ($20–30), below first-party premium ($99–129), justified by materials and feel.

**Non-Goals (v1)**

- NO iPad/Apple Pencil protocol support. Revisit only if Apple opens APIs.
- NO active electronics: no Bluetooth, no haptics, no accelerometer, no companion app. (Sidesteps Apple's US 9,329,703 rotation-detection patent and keeps BOM/battery at zero.)
- NO custom digitizer or host hardware — pen only, riding existing EMR hosts.
- NO multi-protocol (MPP/USI) SKUs in v1. MAY come later for Surface/Chromebook education market.

## 4. Target Users

1. **E-ink note-takers** (beachhead): reMarkable/Boox/Scribe owners — premium accessory buyers (reMarkable sells $79–129 markers; ~791K devices sold 2024) who chose their device *because* it feels like paper. A pen that feels like a pencil completes the metaphor.
2. **Students on Galaxy Tab** taking handwritten notes — erase constantly, currently via button-hold.
3. **Sketchers/artists** — pressure eraser doubles as blender; hex body stays on the desk.

## 5. Product Requirements

### 5.1 Industrial design

- **ID-1 (MUST):** Hexagonal cross-section, 8.5 mm across flats ±0.5 mm; length 170–180 mm.
- **ID-2 (MUST):** Weight 16–20 g; balance point 45–50% from nib.
- **ID-3 (MUST):** Tail eraser cap: thermoplastic elastomer with rubber-eraser durometer feel (Shore A 40–60), replaceable (twist or friction fit), sold in packs.
- **ID-4 (MUST):** Replaceable nib, felt-textured option for paper-like friction (standard EMR 2.3 mm-compatible nib geometry SHOULD be used so existing nib ecosystems work).
- **ID-5 (SHOULD):** Matte painted finish in classic pencil yellow + 2 muted colorways; ferrule-look accent band at the eraser end.
- **ID-6 (MAY):** Laser-engraved personalization (name, like school pencils).

### 5.2 Electrical / sensing

- **EL-1 (MUST):** Passive EMR resonant circuit at nib: ≥4,096 pressure levels, tilt support per host capability.
- **EL-2 (MUST):** Second passive resonant circuit at tail tuned so hosts report the standard EMR "eraser" tool type; ≥1,024 pressure levels.
- **EL-3 (MUST):** Zero battery, zero charging, zero pairing.
- **EL-4 (MUST):** Compatibility verified on: Galaxy Tab S9/S10 family, reMarkable 2 / Paper Pro, Onyx Boox Note/Tab, Kindle Scribe, one Huion + one XP-Pen tablet.

### 5.3 Sourcing / manufacturing

- **MF-1 (MUST):** Source EMR pen internals from an established ODM (candidates: Waltop, Hanvon, Maxeye; King Write's supplier as reference teardown) rather than designing coils in-house for v1.
- **MF-2 (SHOULD):** Custom enclosure (the actual differentiator) via injection-molded ABS or — premium variant — incense-cedar-wrapped like a real pencil.
- **MF-3 (MUST):** Confirm whether ODM route requires a direct Wacom license or is covered by the ODM's existing licensing; get this in writing before production.

### 5.4 Legal

- **LG-1 (MUST):** FTO opinion covering: Microsoft US 10,061,411 (tail-eraser switch, active pens — likely inapplicable to passive design, confirm), Apple US 9,329,703 (rotation detection — avoided by having no orientation sensor, confirm), reMarkable US 12,299,218 (eraser tilt), Amazon US 9,213,424.
- **LG-2 (MUST):** Trademark search on "Pencil²" / "Pencil Squared" (Apple owns "Pencil" marks in this class — likely need a distinct name; treat current name as working title).

## 6. Milestones

**M0 — Feel prototype (now, <$100).** Buy King Write MR05 ($25) + used Galaxy Tab or borrow a reMarkable. Tear down MR05; verify dual-end pressure behavior on each host. Design hex shell in CAD around the extracted internals; 3D-print; assemble. *Acceptance: a printed hex pencil that writes and flip-erases on a Galaxy Tab, and 5 people who try it say the flip "just works."*

**M1 — Validation.** Landing page + signup; demo video of M0 prototype; 15 user tests (BU students, reMarkable subreddit/Discord). *Acceptance: ≥100 signups or ≥10/15 testers prefer flip-erase over their current method.*

**M2 — Design for manufacture.** ODM quotes (MF-1), licensing answer (MF-3), real enclosure CAD, BOM + margin model at 1K/10K units. *Acceptance: landed cost supporting $59–79 retail at ≥50% gross margin.*

**M3 — Pilot run.** 250–500 units, sell direct (site + Etsy/Tindie-class channels) to e-ink communities. *Acceptance: sell-through >60% in 90 days, return rate <5%.*

## 7. Open Questions

1. Eraser as consumable: should the TPE cap visibly wear (authenticity, recurring revenue) or be permanent?
2. Cedar-wrapped premium SKU at launch or later? (Cost vs. the "real pencil" story.)
3. Education/Chromebook (USI) as second protocol — worth a dual-SKU line, or dilution?
4. Brand: does this live as a standalone product, a portfolio/competition project, or a licensing pitch to reMarkable/Boox themselves?

## 8. Risks

| Risk | Severity | Mitigation |
|---|---|---|
| Wacom refuses/prices out pen licensing | High | ODM route may carry licensing (MF-3); fallback to expired-patent EMR implementation with FTO opinion |
| Commodity clones copy the form factor at $25 | Medium | Brand + materials + eraser-feel quality; move fast to community beachhead |
| Apple ships flip-erase Pencil (holds live patents) | Medium | iPad was never the market; would validate the gesture and grow the category |
| E-ink niche too small for venture scale | Low (for current purpose) | Fine — this is a competition/portfolio project first; niche profitability is the reMarkable playbook |
