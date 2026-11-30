---
title: Share "who owes whom" on WhatsApp
status: done
assignee: X-DSI-agent
base_sha: 36d6311
adrs: []
plan_pr: 29
impl_pr: 30
review: auto
---

## Goal
One tap on Money → Balances sends a plain "who owes whom" summary, with UPI IDs, to the family
WhatsApp group, so settling up at the end of the trip happens in the chat everyone already uses.

## Depends on
Nothing. No data-model or rules change.

## Scope
**In:**
1. A pure function builds the message from what Balances already computes: trip name, "as of"
   time, total spent, the suggested payments (who pays whom, how much, the payee's UPI ID if set),
   and each family's balance. It uses WhatsApp formatting (`*bold*`), with no secrets and no links.
2. **Share on WhatsApp** on Balances: on phones it opens the share sheet (which works offline, and
   WhatsApp sends when signal returns); elsewhere it opens WhatsApp (`wa.me`) with the text
   filled in.
3. **Copy**: copies the same text, with a short "Copied" confirmation.
4. Shown only when there's money to talk about; when everyone is settled, the message says so.

**Out:** Sending automatically; per-family private messages; images.

## Acceptance criteria
- [ ] The message lists payments with UPI IDs, every family's balance, the total and the "as of" time; "settled" wording when nothing is owed — check: `npm test`
- [ ] Copy puts that text on the clipboard; Share opens WhatsApp with it (desktop path) — check: `npm run test:e2e -- --grep @whatsapp`
- [ ] Phone share sheet offers WhatsApp and the message reads well in the group — check: manual

## Constraints
- Amounts come from the same `tripBalances` result the screen shows, so they always match.

## Implementer may decide
Wording, emoji, button placement.

## Must escalate
Anything that needs a rules or data-model change.

## Attached content
None.

## Outcome
**Status:** done  
**Commits:** 9edcea0..156b753 (plus a lint clean-up) · **PR:** #30 · **CI run:** see PR #30 checks

### Verified acceptance criteria
- [x] The message lists payments with UPI IDs, every family's balance, the total and the "as of" time, with "settled" wording when nothing is owed — unit job, `src/features/balances/summary.test.ts`
- [x] Copy puts that text on the clipboard; Share opens WhatsApp with it (`wa.me` path) — `e2e` job, `e2e/whatsapp.spec.ts` (`@whatsapp`), phone and desktop

### Unverified (manual) criteria
- [ ] The phone share sheet offers WhatsApp, and the message reads well in the group.

### Deviations
- The buttons sit in the Balances hero, next to your family's balance.
- Also moved `badgeLabel` out of `NavBadge.tsx` (lint warning: a component file shouldn't export helpers).

### New decisions
- None.

### Questions for the planner
- None.
