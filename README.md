# TiraiPay — Private Warung Payments with AnomaPay on BNB Chain

**BNB Chain Privacy Hackathon · AnomaPay track ("Onchain Privacy Made Easy") · $10,000 track**

*Tirai* means "curtain" in Indonesian. TiraiPay puts a curtain over a micro-merchant's money.

## The problem
Indonesia has tens of millions of warungs and micro-merchants. If they accept stablecoins on a public chain, every payment is public forever: competitors can copy their supplier list, guess their margins, watch staff wages, and time robberies or extortion. Public payments are a surveillance feed for small businesses.

## The solution
TiraiPay is a phone-first, plain-language layer over **AnomaPay's shielded pool**:

1. **Shield** — deposit USDT into the shielded pool.
2. **Pay privately** — suppliers, staff wages, and rent are paid with shielded transfers. The chain verifies a zero-knowledge proof; sender, receiver, and amount stay hidden.
3. **Selectively disclose** — when a bank, marketplace, or auditor needs proof, the merchant reveals **one receipt** (with a SHA-256 proof hash in this demo) and nothing else: not the balance, not other payments, not other counterparties.

## What stays private, who can see what, how rules are verified
- **Private:** sender, receiver, amount, balance, payment history inside the shielded pool.
- **Public:** that a valid shielded transaction occurred (proof verified by the Anoma Protocol Adapter on the host chain), plus deposits/withdrawals at the pool boundary.
- **Selectively revealed:** a single payment receipt, only when the merchant chooses to disclose it.
- **Verified by:** AnomaPay's ZK proofs and the onchain Protocol Adapter — validity without exposure.

## Run the demo
Open `index.html` in any browser (no build step, no server, works offline). Balances are simulated locally; **no real funds move**. The demo teaches the exact three actions a merchant performs: shield → pay → disclose.

## Production integration path
`sdk-integration.ts` shows the real integration using the official Anoma App SDK
(`@anomaorg/anoma-app-sdk`): `initWasm()`, keyring creation, Pay Address encoding/validation,
and where mint (shield), transfer, and burn (withdraw) calls plug into this UI.
Backend/indexer endpoint credentials are obtained from Heliax/Anoma per the official
"Build a Simple App" guide (https://docs.anoma.net/build-simple-app).

## Why this fits the track
The AnomaPay track explicitly welcomes technical builds, LLM-assisted projects, and non-code
entries that make onchain privacy *easier to use or understand*. TiraiPay targets the users
who need payment privacy most and understand ZK least — and explains it in one screen,
in their language, with their real counterparties (supplier, staff, landlord).

## Builder
SUPRIADI A (Indonesia) — solo entry. LLM-assisted build, disclosed per track rules.

## Links
- AnomaPay docs: https://docs.anoma.net/anoma-pay-introduction
- SDK getting started: https://docs.anoma.net/getting-started
- Hackathon: https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon
