/**
 * Worker thread: generates wallets in an endless loop and posts
 * every matching one to the main thread as a `GeneratedWallet`.
 *
 * Never exits on its own; it stops together with the main process.
 */

import { parentPort } from 'node:worker_threads'

import { matches } from './matcher.ts'
import { generateWallet } from './wallet.ts'

if (!parentPort) {
  throw new Error('worker.ts must be run as a worker thread')
}

while (true) {
  const wallet = generateWallet()

  if (matches(wallet.address)) {
    parentPort.postMessage(wallet)
  }
}
