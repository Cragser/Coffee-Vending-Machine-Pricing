# Strategy

## Questions Before Implementation

- Should the formatted price always show two decimals (e.g., "$3.00") or omit trailing zeros as in the examples ("$1", "$3")?
- Should the function include the currency symbol in the return value (assume USD: "$"), or return a numeric value and leave formatting to the caller?
- What should happen on invalid input values (throw a typed error, return a Result type, or coerce to a default)?
- Is the use of `zod` required for runtime validation in addition to TypeScript compile-time types, or is TypeScript-only acceptable?
- What Node.js and TypeScript versions should we target for tooling (ts-jest / SWC, ESLint Airbnb config versions)?
- May we add additional test cases beyond the two examples (e.g., medium with sugar, boundary/invalid inputs) to improve safety?
- Are there any rounding/tax rules other than simple sum of components (assume none unless specified)?

## Dependencies

1. Install a Typescript environment
2. Install Jest
3. Install a linter (ESLint)
   3.1 Follow the [Airbnb](https://github.com/airbnb/javascript) style guide
4. Install a formatter (Prettier)
5. Install zod

## Project Structure

```
src/
- services/
   - coffee-vending-machine.service.ts
- utils/
   └── formatter/
      └── price-formatter.ts
- domain/
   └── options/
      └── size.ts
      └── creamer.ts
      └── sweetener.ts
   └── pricing/
      └── prices.ts

test/
└── index.test.ts
```

## TDD

Adventages of TDD:

- Better Code Quality
- Confidence in Changes

### Initial Tests

1. Create a test small, Creamer None, Sweetener None, Sweetener None, expected return $1
2. Create a test large, Creamer Non-Dairy, Sweetener Sugar Alternative, expected return $3

## Code

1. Create enums for size, creamer, sweetener
2. Create types for function
3. Create a function in utils/formatter/price-formatter.ts
4. Create class for Size, Creamer, Sweetener. Validate the values here

## Formatting Rationale

- Represent money as integer cents to avoid floating point errors.
- Format USD by omitting trailing decimals for whole-dollar amounts to match examples ("$1", "$3").
- Preserve two decimals for non-whole amounts (e.g., 170 cents -> "$1.70").
