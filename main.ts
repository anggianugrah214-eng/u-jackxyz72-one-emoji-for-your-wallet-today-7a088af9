// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry is exactly one emoji: 🪦
// RIP, wallet. After a brutal stretch in the market, there is nothing
// left to say — the wallet is dead, and the headstone says it all.
// It is the funniest, most painfully accurate wallet mood a trader
// instantly understands: not "down", not "sad" — gone. Buried.
// No words, no letters, no numbers, no second emoji: just the stone.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🪦";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
console.log(`Wrote ${EMOJI} to /output/entry.txt`);
