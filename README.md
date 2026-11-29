# EVM Vanity Wallet

Generates random EVM wallets in parallel worker threads and keeps only those whose
address matches a set of rules. Every saved wallet comes with its 12-word BIP-39
mnemonic, so it can be imported into MetaMask or any other wallet.

## Requirements

- Node.js 26+ (see `.nvmrc`); TypeScript runs natively, no build step

## Getting started

```bash
npm install
npm start
```

Stop with `Ctrl+C`. Found wallets are appended to the output files as they appear,
so nothing is lost on exit.

## Output

Both files are created in the project root and ignored by git.

| File            | Content                                                  |
| --------------- | -------------------------------------------------------- |
| `wallets.csv`   | `address,mnemonic` — readable only by the owner (`0600`) |
| `addresses.txt` | Addresses only, one per line                             |

## Matching rules

Defined in [`src/matcher.ts`](src/matcher.ts). An address (without `0x`) is kept if:

1. It contains no digits `4`, `7`, `9`
2. It contains at least 24 letters (`a`–`f`)
3. No character repeats 3+ times in a row
4. The only allowed double letters are `bb`, `dd`, `ff` (double digits are fine)

With these rules roughly 1 in 250,000–330,000 addresses matches. On 2 workers
(~700 wallets/s) that is about one wallet every 6–8 minutes.

## Configuration

- **Rules** — edit `matches()` in `src/matcher.ts`; each rule is an `if` that returns `false`
- **Worker count** — `WORKER_COUNT` in `src/main.ts` (a quarter of the CPU cores by default)

## Scripts

| Command                | Description                    |
| ---------------------- | ------------------------------ |
| `npm start`            | Start the generator            |
| `npm run typecheck`    | Type-check without emitting    |
| `npm run format`       | Format all files with Prettier |
| `npm run format:check` | Check formatting only          |

## Security

- `wallets.csv` holds mnemonics in plain text: anyone with the file controls the funds
- Never commit it, upload it to cloud storage or open it in online spreadsheet tools
- For real funds, consider running the generator on an offline machine
