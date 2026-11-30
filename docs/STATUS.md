# Status

> Updated by hand in each PR until agent-workflow's status generator exists.

**App version:** 1.0.0 (in use) · **Protocol version:** 0.2.0 · **First trip:** 4–7 Dec 2026 ·
[Release-freeze ADR](adr/2026-11-23-release-freeze-for-first-trip.md) · [Trip runbook](runbook-trip.md)

## Maintainer actions pending

- [x] Prod Firebase project `x-dsi-trip-budget`: web app, Firestore in asia-south1, Google sign-in,
      OAuth redirect URI for `x-dsi-trip-budget.web.app`, repository variables.
- [x] Dev Firebase project `x-dsi-trip-budget-dev`, deploy service accounts, GitHub environments
      `preview` and `production`. Live deploy works.
- [x] Invite `X-DSI-agent` with Write; add the `main` ruleset (30 Nov).
- [x] Approve and merge the freeze switch (#32); set the `FREEZE` repository variable two days
      before each trip (needs admin).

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

v1.0.0 is the release for real trips. Before each trip, follow the [trip runbook](runbook-trip.md):

- [x] Dry run on the dev site with the families (Mon 30 Nov).
- [ ] Manual checks on real phones: WhatsApp share, UPI app opens prefilled, the spreadsheet
      opens in Google Sheets, install on iPhone and Android.
- [ ] Create the real trip on the live site and send the invite with the
      [welcome image](guide/Welcome-to-Trip-Planner.jpg) and [user guide](guide/Trip-Planner-User-Guide.pdf).
- [ ] Turn the freeze on (`FREEZE` = `true`) two days before; off after settling up.

## Later (v1.1 and after)

- Push notifications for new expenses (needs Cloud Functions, so the Blaze plan).
- Keep "new since you last looked" in step across a person's devices.
- Fresh guide screenshots of the newest screens (the badge, WhatsApp share, recap).

Group chat (text, images, video, polls): decided not worth the time or the paid storage it needs; WhatsApp covers it. Receipt photos and bill OCR (paid storage too).
