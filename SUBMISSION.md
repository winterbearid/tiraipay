# HackQuest Submission Checklist — BNB Privacy Hackathon, AnomaPay track

- Registered: ✅ SUPRIADI A (solo, Indonesia), HackQuest, 17 Dec 2026
- Deadline: **15 Jan 2027, 23:59 UTC** (16 Jan 2027, 07:59 WITA)
- Track prize: $10,000 · LLM-assisted / non-code entries explicitly welcome

## Required artefacts
1. [x] **Codebase** — this folder. Next: push to a public GitHub repo (@winterbearid) and paste URL.
2. [x] **App website** — `index.html` (single file, offline-capable). Next: host free (GitHub Pages from same repo) and paste URL.
3. [x] **X post** — draft in `X-POST.md`. Next: post from @_galxepro with screenshot, paste URL.
4. [x] **Video pitch** — 90s script in `PITCH.md`. Next: record on phone, upload YouTube, paste URL.

## Submission text (paste into HackQuest)
**Project name:** TiraiPay — Private Warung Payments with AnomaPay
**One-liner:** Three buttons (shield, pay privately, disclose one receipt) that make AnomaPay's shielded payments understandable for Indonesian micro-merchants.
**What stays private:** sender, receiver, amount, balance, history inside the shielded pool.
**Who can see what:** the public sees only a valid ZK proof (plus pool-boundary deposits/withdrawals); a bank/auditor sees only the single receipt the merchant chooses to disclose.
**How rules are verified:** AnomaPay ZK proofs verified by the onchain Protocol Adapter on BNB Chain; production path via the official Anoma App SDK (see sdk-integration.ts).
**Disclosure:** LLM-assisted build, per track rules. Demo simulates balances locally; no real funds move.
