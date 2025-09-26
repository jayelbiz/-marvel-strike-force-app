# MSF Team Builder - MVP Plan (Lowest Complexity)

Goal: deliver a usable, offline-first desktop tool for JDOMINION7 with minimal moving parts. Favor simple algorithms, CSV import only, small schema, and clear upgrade path.

## 1) MVP Scope
- **Roster import (CSV only)** and local browsing.
- **Mode-based single-team recommendation** for War, Crucible, Raids (3 modes to start). Arena/Campaigns/Events later.
- **ISO suggestion (basic)** by kit archetype and simple mode overrides.
- **Notes/meta references (manual)** to justify picks.

Out of scope for MVP:
- Google Sheets/MSF API/OCR; no cloud.
- ILP or multi-team packing; use greedy scoring only.
- Offer evaluator and upgrade planner deferred to Phase 2.

## 2) Tech Choices (Keep It Simple)
- **Tauri + Vite + React + TypeScript + Tailwind**.
- **SQLite + Drizzle ORM** (lean footprint, easy migrations).
- **No background services**, no feature flags initially; wire later when needed.

## 3) Minimal Data Model
```ts
// Entities kept intentionally small
interface Character { id: string; slug: string; name: string; owned: boolean; traits: { role?: string; faction?: string; tags: string[]; }; }
interface PowerSnapshot { id: string; characterId: string; totalPower: number; gearTier: number; level: number; stars: number; redStars: number; speed?: number; recordedAt: string; }
interface IsoLoadout { characterId: string; class: "Striker"|"Raider"|"Skirmisher"|"Healer"|"Fortifier"; tier?: number; updatedAt: string; }
interface SynergyRule { id: string; tags?: string[]; faction?: string; weight: number; rationale?: string; }
interface MetaNote { id: string; title: string; url?: string; tags: string[]; createdAt: string; }
```
- Only latest snapshot needed in MVP; store full history later.

## 4) CSV Import (MVP)
- Expected columns: `Name, Slug(optional), Owned, Power, GearTier, Level, Stars, RedStars, Speed(optional), ISO(optional)`.
- Mapping: resolve by `Slug` if present else normalize `Name` to slug. Create if missing. Upsert latest values.
- Validation: missing numeric fields default to 0; log import warnings; show a simple report.

## 5) Team Recommendation (Greedy Scoring)
- Scoring = `base(power_norm) + modeWeight(role/trait) + synergyBoost(tags/faction) - roleImbalancePenalty`.
- Greedy algorithm: sort candidates by score under constraints (owned==true, built threshold like gear>=10), pick top 5 without duplicates.
- Slotting: fixed template (Tank 2/4 if present; chain units at 1/5). If absent, keep natural order.
- Turn order: order by `speed` descending for opener list if available.

Configuration
- Store weights in `config/rules.json` so JDOMINION7 can tweak without code changes.

## 6) ISO Advisor (Basic)
- Static mapping: `role -> default ISO` with small per-mode overrides.
- Explain rationale from a short rule description table.

## 7) UI (Barebones)
- Routes: `/roster` (table + import), `/teams` (select mode → recommended team), `/meta` (list notes, add link).
- Components: `RosterTable`, `ModeSelector`, `TeamCard` (shows slots, opener order, ISO badges), `ImportDialog`.

## 8) Testing Strategy (Right-sized)
- Fixture: one CSV producing a known recommended team for War/Crucible/Raids.
- Unit tests for: scoring function, greedy picker, CSV mapping.
- Cypress/Playwright smoke for: import → recommend team.

## 9) Risks & Simplifications
- Missing stats (e.g., speed) → fall back gracefully; mark confidence low.
- Meta drift → manual notes only; no automation.
- Naming inconsistencies → use a small `aliases.json` mapping for common variants.

## 10) Phase 2 Candidates (After MVP)
- Offer evaluator and upgrade planner.
- Multi-team packing and ILP light.
- Google Sheets import; profiles; backup/restore; settings screen.

## 11) Milestones (MVP)
- **M0 (1–2d):** Project bootstrap, DB init, schema.
- **M1 (3–4d):** CSV import, roster table.
- **M2 (4–5d):** Scoring + greedy team picker, `/teams` UI.
- **M3 (2–3d):** ISO advisor basic + rationale; `/meta` notes.
- **M4 (1–2d):** Tests + packaging draft.

## Open Questions
- Minimum “built” threshold defaults (gear/level) for constraints?
- Initial weights for modes; which mode most important to JDOMINION7?
- CSV column spec from your current roster export?

## Implementation Checklist (MVP Execution)

- [ ] Project scaffold (Tauri + Vite + React + TypeScript + Tailwind)
  - [ ] Repo init and folder structure
  - [ ] Tailwind configured and base layout

- [ ] Storage layer
  - [ ] SQLite file initialization
  - [ ] Drizzle models: `Character`, `PowerSnapshot`, `IsoLoadout`, `MetaNote`
  - [ ] Repositories with CRUD and simple pagination

- [ ] Config & normalization
  - [x] Add `config/rules.json` (mode weights, scoring, constraints, ISO defaults)
  - [x] Add `config/aliases.json` (name → slug aliases)
  - [ ] Add basic `slugify` util and alias resolver

- [ ] CSV Importer
  - [ ] Parse expected columns (Name, Slug, Owned, Power, GearTier, Level, Stars, RedStars, Speed, ISO)
  - [ ] Map to schema, upsert by slug/name
  - [ ] Produce import report (inserted/updated/warnings)

- [ ] Team recommendation
  - [ ] Implement scoring function using `config/rules.json`
  - [ ] Greedy selection for 5 characters under constraints
  - [ ] Slotting heuristic and opener order by speed

- [ ] ISO advisor (basic)
  - [ ] Return default ISO by role with per-mode override
  - [ ] Include short rationale text

- [ ] UI routes
  - [ ] `/roster`: table + CSV import dialog
  - [ ] `/teams`: mode selector → recommendation card (slots, opener list, ISO badges)
  - [ ] `/meta`: add/view notes with timestamp

- [ ] Tests & fixtures
  - [ ] Golden CSV fixture and expected teams for 3 modes
  - [ ] Unit tests: scoring, greedy picker, CSV mapping
  - [ ] Playwright smoke: import → recommend team

