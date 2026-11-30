# Trip runbook

How to run any trip on Trip Planner, from a week before to settling up afterwards. It's written
for the organiser (who also maintains the app). For travellers, see the
[user guide](guide/Trip-Planner-User-Guide.pdf).

- **Live site (real trips):** https://x-dsi-trip-budget.web.app
- **Test site (dry runs, never real data):** https://x-dsi-trip-budget-dev.web.app
- **Freeze:** the repository variable `FREEZE` (Settings → Secrets and variables → Actions →
  Variables). See the [release-freeze ADR](adr/2026-11-23-release-freeze-for-first-trip.md).

## A week before

- [ ] Ship any last changes and cut a release (bump the version, gather `changelog.d/` into
      `CHANGELOG.md`, tag `vX.Y.Z`, publish a GitHub release).
- [ ] Optional: a dry run on the **test site** with one adult per family
      ([checklist](dry-run.md)). Fix what it finds.
- [ ] Create the trip on the **live** site: dates, destination, distance, families (with UPI IDs
      for anyone who'll be paid back), itinerary, important info and budget.
- [ ] Share the invite link with the [welcome image](guide/Welcome-to-Trip-Planner.jpg) and
      the [user guide](guide/Trip-Planner-User-Guide.pdf).

## Two days before

- [ ] Everyone has joined, picked their family and installed the app (Trip → People shows who
      has joined). Chase anyone missing.
- [ ] Everyone opens the app once **on Wi-Fi** and taps **Reload** if offered, so the latest
      version is cached for no-signal use.
- [ ] Turn the **freeze on**: set `FREEZE` = `true`. From now on, merges reach only the test site.

## During the trip

- **Don't change the live site.** No merges are needed; if something gets merged, the freeze
  keeps it off the live site.
- **Daily backup:** each evening an organiser taps **Expenses → Download spreadsheet** and posts
  the file in the group. That's a full copy of every expense, outside the app.
- **Settle as you go (optional):** after big shared costs, **Money → Balances → Share on
  WhatsApp** keeps everyone in the picture.

### When something goes wrong

| Problem | What to do |
|---|---|
| "Waiting to sync" / "Not synced yet" | Nothing is lost; it's on the phone. Keep the app open for a minute once there's signal. If it's still stuck, close and reopen the app **only after** it says synced. |
| Someone can't sign in | Open the link in Chrome (Android) or Safari (iPhone), not inside WhatsApp; needs internet once. |
| Picked the wrong family | Trip → Your family → change it. Their past expenses keep the family they were saved with; an organiser can edit those. |
| An expense is wrong | The person who added it, or an organiser, taps it and edits or deletes it. |
| Pay with UPI does nothing | The payer needs a UPI app installed; check the receiving family's UPI ID on the Trip tab. |
| Numbers look different on two phones | One phone hasn't synced yet. Check for "Waiting to sync"; balances are always worked out from what's on that phone. |
| A real bug | Get the **version line** from the bottom of their screen, their phone model and a screenshot. Work around it if you can; fix after the trip. |

### Emergency fix during the freeze

Only for something that blocks the trip (people can't add expenses, balances are wrong).

1. Fix it in a normal PR. Check it on the PR's preview, then merge. It reaches the **test site**
   only.
2. Try it on the test site from a real phone.
3. Deploy live on purpose: **Actions → deploy → Run workflow** (branch `main`).
4. Tell the group to open the app and tap **Reload**.

## After the trip

- [ ] The Trip page shows the recap. Post **Share on WhatsApp** from Balances in the group.
- [ ] Each payer uses **Pay with UPI**, then **Mark as paid**. Repeat until Balances says
      everyone is settled.
- [ ] Download the final spreadsheet and keep it.
- [ ] Lift the freeze: delete `FREEZE` or set it to `false`.
- [ ] Note what to improve in `docs/STATUS.md` (Next / Later) for the next version.
