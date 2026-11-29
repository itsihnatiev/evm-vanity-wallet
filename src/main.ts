/**
 * Entry point: spawns worker threads and saves every matching wallet.
 *
 * Output files (in the project root):
 * - `wallets.csv` — addresses with mnemonics, readable only by the owner (0600).
 * - `addresses.txt` — addresses only, one per line.
 */

import { appendFileSync, chmodSync, existsSync, writeFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { join } from 'node:path'
import { Worker } from 'node:worker_threads'

import type { GeneratedWallet } from './wallet.ts'

const WALLETS_FILE = join(import.meta.dirname, '..', 'wallets.csv')
const ADDRESSES_FILE = join(import.meta.dirname, '..', 'addresses.txt')

/** Leave most cores free so the machine stays responsive. */
const WORKER_COUNT = Math.max(1, Math.floor(availableParallelism() / 4))

if (!existsSync(WALLETS_FILE)) {
  writeFileSync(WALLETS_FILE, 'address,mnemonic\n', { mode: 0o600 })
}

// Also fixes permissions of a file created outside this script
chmodSync(WALLETS_FILE, 0o600)

for (let i = 0; i < WORKER_COUNT; i++) {
  const worker = new Worker(new URL('./worker.ts', import.meta.url))

  worker.on('message', (wallet: GeneratedWallet) => {
    appendFileSync(WALLETS_FILE, `${wallet.address},${wallet.mnemonic}\n`)
    appendFileSync(ADDRESSES_FILE, `${wallet.address}\n`)

    console.log(`🎯 ${wallet.address}`)
  })

  worker.on('error', (error) => {
    console.error('❌ Worker failed:', error)
    process.exit(1)
  })
}

console.log(`🚀 Started ${WORKER_COUNT} workers`)
console.log(`💾 Saving to ${WALLETS_FILE} and ${ADDRESSES_FILE}`)
