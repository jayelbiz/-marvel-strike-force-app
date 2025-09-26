Role: You are a senior full-stack architect preparing a plan-only design for a local, offline-first desktop app that helps player JDOMINION7 plan and build strategic teams for Marvel Strike Force (MSF).
Instruction: Produce a complete design plan; do not generate any production code yet.

1) Objectives & Scope

Summarize the app’s goals in 3–5 bullets: roster tracking, mode-based team generation (Arena/War/Crucible/Raids/Campaigns/Events), ISO-8 advice, slot order, openers/sequence, upgrade planner, and offer ROI.

State non-goals for v1 (e.g., no live game client automation, no scraping; local-first; optional API connector later).

2) Architecture Overview

Recommend: Tauri + React + TypeScript + Tailwind + SQLite (Drizzle/Prisma).

Show a simple diagram of layers: UI ↔ Domain/Services ↔ Data (SQLite); optional Integrations (Google Sheet import, MSF Dev Beta when available) behind feature flags.

Enumerate modules and their responsibilities (each single-responsibility):

rosterImport (CSV/XLSX), msfClient (future API), teamPicker (optimizer), isoAdvisor, offerEvaluator, upgradePlanner, metaFeed, storage (DB), ui-* (page-level).

3) Data Model (v1 schema)

Define TypeScript-style interfaces (no code, just interface blocks):

Character, IsoLoadout, PowerSnapshot, Team, TeamMember, GameMode, SynergyRule, Recommendation, OfferTile, MetaNote.

Include key fields: traits (origin/role/faction/tags), stars/red stars, gearTier, speed, ISO, abilities, power, timestamps.

Explain how we identify characters (stable id/slug) and normalize duplicates (e.g., Emma variants).

4) Team Generation Engine (Design)

Scoring pipeline:

Base score from roster stats → mode multipliers → synergy rules → tag/room bonuses → penalties (role imbalance).

Constraint solver (small ILP/greedy hybrid):

Choose best 5 under constraints (traits required, role mix, “owned/built”).

Slotting & turn order:

Rules for Slots 1–5 (edges vs center), adjacency/chain considerations, speed-based opener ordering.

ISO-8 recommender:

Rule matrix per kit archetype + mode overrides (Striker/Raider/Skirmisher/Healer/Fortifier), with rationale.

Output format:

Recommendation object: team list, slot order, openers/sequence notes, ISO suggestions, confidence, and “why” explanation.

5) Imports & Integrations

Google Sheet/CSV mapping (columns → fields; upsert rules; conflict handling).

Future MSF Dev Beta connector (behind flag; caching; rate limits; graceful fallback).

Optional OCR pipeline (later): human-in-the-loop validation.

6) Offer & Upgrade Planning

Offer Evaluator:

Inputs: shards, cores, gold, ISO; value per $; priority alignment to player goals.

Upgrade Planner:

Inputs: current resources and targets; outputs: Top 10 ROI upgrades by mode, with projected power delta and gating (training/gold/gear/ISO).

7) Meta Feed (Strategy Refresh)

Curated links and notes with timestamps; show how recommendations cite the meta entry that influenced them.

Explain how we’ll manage “stale vs current” advice (age badges, manual refresh).

8) Security & Privacy

Local-first storage; tokens in OS keychain; no telemetry by default.

ToS-safe: no client automation/scraping. Only user-provided data or official API.

9) Testing Strategy

Unit test plan for: scoring, constraint solver, ISO advisor, importer validators.

Golden test fixtures: 5 sample rosters → expected teams per mode.

UI smoke tests (Playwright) for critical flows (import → build team → export).

10) Risks & Mitigations

Data quality variance (missing stats) → validators & sensible defaults.

Meta drift → meta feed with timestamps and manual accept.

Overfitting to one player → rules editable (JSON) and documented.

11) Deliverables for Next Step (Implementation Tickets)

List bite-sized tasks (schema, DB migrations, importer, teamPicker core, isoAdvisor core, minimal UI routes /roster, /teams, /planner, /offers, /meta).

For each task: acceptance criteria, inputs/outputs, and test checklist.

Output Requirements

Deliver a structured, concise design plan following sections 1–11.

Use bullet lists, small diagrams (ASCII/mermaid), and example payloads.

No production code.

End with a milestone roadmap (M1–M3) and a short “Open Questions” list.
