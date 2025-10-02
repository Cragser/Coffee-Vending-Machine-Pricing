/**
 * Formats an integer number of cents as a USD string. Examples:
 *  - 100 -> "$1"
 *  - 170 -> "$1.70"
 *  - 300 -> "$3"
 *
 * Rationale: We avoid floating point math by keeping values in cents and formatting
 * deterministically. Trailing decimals are omitted for whole-dollar prices to match
 * the examples in the specification, while preserving two decimals for non-whole values.
 */
export function formatUsdFromCents(cents) {
    if (!Number.isInteger(cents) || cents < 0) {
        throw new Error('Price must be a non-negative integer number of cents');
    }
    const dollars = Math.floor(cents / 100);
    const remainder = cents % 100;
    if (remainder === 0) {
        return `$${dollars}`;
    }
    return `$${dollars}.${remainder.toString().padStart(2, '0')}`;
}
