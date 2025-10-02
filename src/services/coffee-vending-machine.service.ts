import { CoffeeInputSchema, type CoffeeInput } from '../domain/order/coffee-input';
import { totalPriceCents } from '../domain/pricing/prices';
import { formatUsdFromCents } from '../utils/formatter/price-formatter';

/**
 * Calculates and returns the formatted price for a coffee order.
 * Accepts a CoffeeInput object with size, creamer, and sweetener.
 * Returns a string formatted as USD (e.g., "$1", "$1.70").
 */
export function calculateCoffeePriceFormatted(input: CoffeeInput): string {
  const { size, creamer, sweetener } = CoffeeInputSchema.parse(input);
  const cents = totalPriceCents(size, creamer, sweetener);
  return formatUsdFromCents(cents);
}
