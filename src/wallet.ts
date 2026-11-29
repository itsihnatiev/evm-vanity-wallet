import { Wallet } from 'ethers'

export type GeneratedWallet = {
  /** 0x-prefixed address in lowercase. */
  address: string
  /** 12-word BIP-39 mnemonic phrase. */
  mnemonic: string
}

/** Generates a random wallet at the MetaMask default path `m/44'/60'/0'/0/0`. */
export function generateWallet(): GeneratedWallet {
  const wallet = Wallet.createRandom()

  return {
    address: wallet.address.toLowerCase(),
    // Always set by createRandom()
    mnemonic: wallet.mnemonic!.phrase,
  }
}
