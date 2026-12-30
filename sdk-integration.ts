/**
 * TiraiPay × AnomaPay — production integration sketch.
 *
 * Based on the official Anoma docs:
 *  - https://docs.anoma.net/getting-started
 *  - https://docs.anoma.net/build-simple-app
 *
 * Install: npm install @anomaorg/anoma-app-sdk wagmi viem   (Node >= 22)
 * Backend / indexer / Envio endpoint credentials: contact Heliax (per docs).
 * This file is the wiring diagram for replacing the demo's simulated
 * balances with real shielded transfers. It is not executed by index.html.
 */
import {
  initWasm,
  createUserKeyring,
  encodePayAddress,
  extractUserPublicKeys,
  isValidPayAddress,
  // TransferBuilder / mint / burn helpers are imported from the SDK's
  // domain modules once endpoint credentials are provisioned.
} from "@anomaorg/anoma-app-sdk";

export async function bootTiraiPay() {
  // 1. The SDK's crypto layer is Rust compiled to WebAssembly.
  await initWasm();

  // 2. Create (or restore from a WebAuthn passkey) the user's keyring.
  //    The keyring holds the four key pairs that identify a user on
  //    the Anoma Pay protocol. Serialized keyrings contain private key
  //    material: store only in secure, user-controlled storage.
  const keyring = createUserKeyring();

  // 3. The Pay Address is what a warung shares to get paid privately.
  const publicKeys = extractUserPublicKeys(keyring);
  const payAddress = encodePayAddress(publicKeys);
  return { keyring, payAddress };
}

export function validateRecipient(payAddress: string): boolean {
  // Always validate before a shielded transfer (UI step "Pay to").
  return isValidPayAddress(payAddress);
}

/**
 * UI action mapping (index.html → SDK):
 *  - "Shield deposit"        → mint: deposit ERC-20 into the shielded pool
 *  - "Send private payment"  → shielded transfer to a Pay Address
 *  - "Withdraw"              → burn: withdraw back to the EVM wallet
 *  - "Disclosure receipt"    → export a single-payment proof/receipt
 *                              without revealing balance or history
 */
