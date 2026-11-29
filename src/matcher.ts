/**
 * Checks whether an address satisfies all matching rules.
 *
 * @param address - 0x-prefixed address in lowercase.
 * @returns `true` if no rule rejects the address.
 */
export function matches(address: string): boolean {
  const hex = address.slice(2)

  // No digits 4, 7, 9
  if (/[479]/.test(hex)) {
    return false
  }

  // At least 24 letters
  if (hex.replace(/[0-9]/g, '').length < 24) {
    return false
  }

  // No character repeated 3+ times in a row
  if (/(.)\1\1/.test(hex)) {
    return false
  }

  // Only bb, dd, ff allowed as double letters
  if (/([ace])\1/.test(hex)) {
    return false
  }

  return true
}
