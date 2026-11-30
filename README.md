# Trip Planner

<img src="docs/brand/logo-512.png" alt="" width="96" align="right">

One shared app for travelling together. Plan the days, log every expense on the road, split it
fairly between families of any size, and settle up with UPI at the end, even with no signal.

**Use it:** https://x-dsi-trip-budget.web.app · **Test site:** https://x-dsi-trip-budget-dev.web.app

- **Plan:** dates, destination, distance, cars, buses, trains and flights, a day-by-day itinerary,
  and pinned important info (hotels, helplines).
- **Track:** anyone adds expenses in seconds, offline too. Split equally per family, per head,
  dish by dish, or just for one family. See what others added since you last looked.
- **Budget:** what the trip should cost, each family's share, and where the money actually went.
- **Settle:** who owes whom in the fewest payments, pay with your own UPI app, and share the
  summary on WhatsApp. After the trip, the Trip page becomes a recap.

It's an offline-first PWA (React, Vite, Firebase) for phones and computers. It's free, has no ads,
and never touches anyone's money: it only works out amounts and opens your UPI app.

## For travellers

- [User guide (PDF, 5 pages)](docs/guide/Trip-Planner-User-Guide.pdf): what the app does, how to
  join, install it and use it.
- [Welcome image](docs/guide/Welcome-to-Trip-Planner.jpg): share it in the group chat with the
  trip's invite link.

## For organisers: running a trip

1. Sign in on the **live** site and **create the trip**: name, dates, destination, distance.
2. Add the **families** on the Trip tab (adults, kids, and a UPI ID for anyone who'll be paid
   back). Then add the **itinerary** (Trip → See full itinerary), the **important info** (the
   📌 card on Home) and the **budget** (Money → Budget).
3. **Create an invite link** (Trip → Invite people) and share it with the
   [welcome image](docs/guide/Welcome-to-Trip-Planner.jpg) and the
   [user guide](docs/guide/Trip-Planner-User-Guide.pdf).
4. Make sure everyone joins, picks their family and installs the app **on Wi-Fi before leaving**.
5. Follow the [trip runbook](docs/runbook-trip.md) for the freeze, daily backups, problems on
   the road and settling up afterwards.

## For developers

| Task | Command |
|---|---|
| Install | `npm ci` |
| Dev server against local emulators | `npm run dev:emulators` |
| Lint, typecheck, unit tests | `npm run lint && npm run typecheck && npm test` |
| Firestore rules tests (Java 21) | `npm run test:rules` |
| End-to-end tests, phone and desktop | `npm run test:e2e` |
| Production build | `npm run build` |
| Regenerate icons from the logo | `python3 scripts/make-icons.py public` |

More in [AGENTS.md](AGENTS.md). Money is always integer paise; balances are computed, never
stored; see [docs/data-model.md](docs/data-model.md).

**Deploys.** Pull requests get a preview on the dev project. Merging to `main` deploys to the dev
site and to the live site, unless the `FREEZE` repository variable is `true`, in which case only
the dev site updates. An emergency live deploy is *Actions → deploy → Run workflow*. See the
[runbook](docs/runbook-trip.md).

**Releases.** Each change adds a fragment to [`changelog.d/`](changelog.d/README.md). A release
bumps `package.json`, gathers the fragments into [CHANGELOG.md](CHANGELOG.md), and is tagged
`vX.Y.Z` with a GitHub release. The version and build show at the bottom of every screen.

**How it's built.** This project follows the
[agent-workflow](https://github.com/X-DSI/agent-workflow) protocol: decisions in
[`docs/adr/`](docs/adr/), work orders in [`docs/handoff/`](docs/handoff/), current state in
[`docs/STATUS.md`](docs/STATUS.md), brand in [`docs/brand/`](docs/brand/README.md).

Built with ♥ by [DSI](https://github.com/X-DSI).
