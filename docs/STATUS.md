# Status

> Updated by hand in each PR until agent-workflow's status generator exists.

**Protocol version:** 0.2.0 · **First trip:** 4–7 Dec 2026 · **Feature freeze:** Sun 29 Nov ·
[Release-freeze ADR](adr/2026-11-23-release-freeze-for-first-trip.md)

## Maintainer actions pending

- [x] Prod Firebase project `x-dsi-trip-budget`: web app, Firestore in asia-south1, Google sign-in,
      OAuth redirect URI for `x-dsi-trip-budget.web.app`, repository variables.
- [x] Dev Firebase project `x-dsi-trip-budget-dev`, deploy service accounts, GitHub environments
      `preview` and `production`. Live deploy works.
- [ ] Invite `X-DSI-agent` with Write; add the `main` ruleset.

## Handoffs

| # | Handoff | Depends on | Assignee | Review | Target |
|---|---|---|---|---|---|
| 1 | [App skeleton — PWA shell, sign-in, Firestore offline, CI, hosting](handoff/2026-11-23-app-skeleton.md) | — | X-DSI-agent · **done** (#4) | human | Tue 24 Nov |
| 1 | [Split and settlement engine](handoff/2026-11-23-split-engine.md) | — (parallel) | X-DSI-agent · **done** (#3) | auto | Tue 24 Nov |
| 2 | [Trip planning, families and invite links](handoff/2026-11-23-trip-planning-and-invites.md) | skeleton | X-DSI-agent · **done** (#5) | human | Thu 26 Nov |
| 3 | [Dashboard — countdown, welcome, summary](handoff/2026-11-23-dashboard.md) | trip planning | X-DSI-agent · **done** (#7) | auto | Fri 27 Nov |
| 4 | [Expenses — add, edit and split, offline](handoff/2026-11-24-expenses.md) | trip planning | X-DSI-agent · **done** (#9) | human | Thu 26 Nov |
| 5 | [Budget vs actual, balances and UPI settle-up](handoff/2026-11-24-budget-and-balances.md) | expenses | Claude Code (local) · **done** (#10) | human | Sat 28 Nov |
| 6 | [Money tab and "Your family" card](handoff/2026-11-24-money-tab-and-family-card.md) | — | X-DSI-agent · **done** (#13) | auto | Wed 25 Nov |
| 7 | [Day-by-day itinerary](handoff/2026-11-24-itinerary.md) | — | X-DSI-agent · **done** (#14) | human | Thu 26 Nov |
| 8 | [Dashboard additions](handoff/2026-11-24-dashboard-additions.md) | 6, 7 | X-DSI-agent · **done** (#15) | human | Fri 27 Nov |
| 9 | [Dark theme](handoff/2026-11-24-dark-theme.md) | 6, 7, 8 | X-DSI-agent · **done** (#16) | auto | Sat 28 Nov |
| 10 | [Expense spreadsheet, who changed what, where the money went](handoff/2026-11-25-expense-export-history-spending.md) | — | X-DSI-agent · **done** (#19) | auto | Fri 27 Nov |
| 11 | ["New since you last looked" on Expenses](handoff/2026-11-28-new-since-last-look.md) | — | X-DSI-agent · **done** (#24, landed via #25) | auto | Sun 29 Nov |
| 12 | [Trip recap once the trip is over](handoff/2026-11-30-trip-recap.md) | — | X-DSI-agent · **done** (#27) | auto | Tue 1 Dec |
| 13 | [Share "who owes whom" on WhatsApp](handoff/2026-11-30-whatsapp-balances.md) | — | X-DSI-agent · **done** (#30) | auto | Tue 1 Dec |

## Next

The first five handoffs are done and live. Remaining before the trip:

- [x] Finish handoffs 6–9 before the freeze (PRs #13–#16).
- [ ] Run the [dry run](dry-run.md) on the dev project with the families (Mon 30 Nov).
- [ ] Manual checks on real phones: WhatsApp share, UPI app opens prefilled, add an expense in
      under 10 s, Google sign-in on the live site, install on iPhone and Android.
- [ ] Feature freeze end of Sun 29 Nov; after that only `fix/` PRs.
- [ ] Create the real trip on the live site and send the invite (by Wed 2 Dec).
- [ ] No deploys Thu 3 – Tue 8 Dec.

## Later (after the trip)

Group chat (text, images, video, polls): decided not worth the time or the paid storage it needs; WhatsApp covers it. Receipt photos and bill OCR (paid storage too).
