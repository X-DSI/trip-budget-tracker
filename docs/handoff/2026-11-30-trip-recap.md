---
title: Trip recap on the Trip page once the trip is over
status: done
assignee: X-DSI-agent
base_sha: d9f9132
adrs: []
plan_pr: 26
impl_pr: 27
review: auto
---

## Goal
After the last day, the Trip page looks back instead of ahead: the hero says "Hope you had a great
trip!", and a short recap of the itinerary replaces "Coming up".

## Depends on
Nothing. No data-model or rules change.

## Scope
**In:**
1. When the trip's phase is `after` (the day after the end date, in the trip's time zone), the
   Trip page hero shows "Hope you had a great trip!" with the dates and a line of thanks, plus
   links to **Where the money went** (Money → Budget) and **Settle up** (Money → Balances).
2. A **Trip recap** card replaces "Coming up": days, places visited, km travelled and number of
   plans, then one line per day (e.g. "Day 2 · Sat 5 Dec: Botanical Garden, Lake boat ride +2
   more"), and a link to the full itinerary, which stays unchanged.
3. Before and during the trip, nothing changes.

**Out:** Home's wrap-up card (already exists); editing the itinerary after the trip (still
possible on the Itinerary page); photos.

## Acceptance criteria
- [ ] Recap maths: days, unique places, km (travel legs, else the trip's estimate), per-day highlights with "+N more" — check: `npm test`
- [ ] After the end date the hero says "Hope you had a great trip!" and the recap shows instead of Coming up; before and during, unchanged — check: `npm run test:e2e -- --grep @recap`
- [ ] Readable in light and dark — check: manual

## Constraints
- Phase comes from the existing `tripPhase` (trip time zone), the same one Home uses.

## Implementer may decide
Wording, layout, how many highlights per day (2–3).

## Must escalate
Anything that needs a rules or data-model change.

## Attached content
None.

## Outcome
**Status:** done  
**Commits:** 0dfb8be..6163d30 · **PR:** #27 · **CI run:** see PR #27 checks

### Verified acceptance criteria
- [x] Recap maths: days, unique places, km (travel legs, else the trip's estimate), per-day highlights with "+N more" — unit job, `src/features/itinerary/recap.test.ts`
- [x] After the end date, the hero and the recap replace Coming up; before, unchanged — `e2e` job, `e2e/recap.spec.ts` (`@recap`), phone and desktop. "During" uses the existing Coming up path, which existing e2e still covers.

### Unverified (manual) criteria
- [ ] Readable in light and dark.

### Deviations
- Highlights list places before travel legs, so a day reads "Botanical Garden, Lunch…" rather than "Drive up…".
- `useMinuteClock` moved from `Dashboard.tsx` to `src/lib/useMinuteClock.ts` to share it.

### New decisions
- Implementation PRs target `main` directly instead of stacking on the plan branch (after #24 was stranded).

### Questions for the planner
- None.
