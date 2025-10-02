# Why Error Cases Matter (Exercise Justification)

This document exists only for this exercise. Its purpose is to justify the test cases that assert error handling and to call out where such errors arise in the codebase.

## What We Test And Why

- Invalid enum values (size/creamer/sweetener)
  - Ensures runtime validation rejects values outside the domain.
  - Covered in `test/index.test.ts:1` with inputs like `size: 'Tiny'`, `creamer: 'Invalid'`, `sweetener: 'Honey'`.
- Missing properties
  - Guarantees the aggregate input requires all fields.
  - Covered in `test/index.test.ts:1` (omitting `sweetener`).
- Wrong types
  - Protects against non-string or malformed inputs from IO.
  - Covered in `test/index.test.ts:1` (number/null/object).
- Valid combinations and formatting
  - Verifies pricing tables and output formatting (e.g., `$2` vs `$1.95`).
  - Covered in `test/index.test.ts:1` with multiple combinations.

## Where Errors Are Caught

- Option schemas
  - `src/domain/options/size.ts:1`, `src/domain/options/creamer.ts:1`, `src/domain/options/sweetener.ts:1`
  - Each defines a Zod enum that rejects invalid values.
- Aggregate order schema
  - `src/domain/order/coffee-input.ts:1`
  - `CoffeeInputSchema` composes option schemas to require exactly the allowed fields.
- Service validation boundary
  - `src/services/coffee-vending-machine.service.ts:1`
  - `calculateCoffeePriceFormatted` calls `CoffeeInputSchema.parse(...)` to fail fast.
- Pricing logic
  - `src/domain/pricing/prices.ts:1`
  - Maps validated options to cents; tests assert correct totals for combinations.
- Formatting
  - `src/utils/formatter/price-formatter.ts:1`
  - Formats cents to USD; current tests cover whole vs fractional dollars via end-to-end checks.

## Potential Gaps (Not Required Here)

- Formatter edge cases
  - Zero-padding like `$2.05`, negative or non-integer cents rejection. Could be unit-tested directly.
- Pricing table drift
  - Adding a new option without updating pricing would misprice orders; guard with combination tests.
- Schema drift
  - Introducing a new domain option requires updating `CoffeeInputSchema` to include it; add tests asserting required fields.

## Summary

These tests document and enforce the domain’s runtime guarantees at construction time, the correctness of pricing data, and the expected USD output shape. They are included here solely to demonstrate and justify error handling for this exercise.
