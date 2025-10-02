## Coffee Vending Machine Pricing

A small TypeScript library that models a coffee vending machine’s pricing. It validates domain options (size, creamer, sweetener) with Zod value objects and exposes a simple service to compute a formatted USD price.

### Install

- Prereqs: Node 18+ and pnpm
- Install deps: `pnpm install`

### Run

- Build: `pnpm build`
- Tests: `pnpm test`
  - If your environment has Watchman issues: `npx jest --watchman=false --runInBand`
- Lint: `pnpm lint`
- Format: `pnpm format`

### Usage

```ts
import { calculateCoffeePriceFormatted } from './src/services/coffee-vending-machine.service';

const price = calculateCoffeePriceFormatted({
  size: 'Medium',
  creamer: 'Dairy',
  sweetener: 'Sugar',
});
// => "$1.95"
```

### Why TDD

We use TDD to lock in requirements as executable examples: small, focused tests define domain rules (valid options, totals, and formatting) before implementation. This reduces regressions, clarifies intent, and makes refactors safe as we extend pricing or options. See more in `docs/application/strategy.md:1`.

### Why ESLint

ESLint enforces a consistent, error‑preventing code style that complements TypeScript and Prettier. It catches unsafe patterns early, keeps imports tidy, and ensures formatting is automated so reviews focus on behavior, not style. For the specific rule choices and rationale, see `docs/infrastructure/eslint-rules-justification.md:1`.

### Agents & Prompts

We use documentation related to the project, and I saved my conversation with Gemini and Codex to be more clear in my normal workflow.
--- `docs/promps/` - The prompts for Gemini and Codex.

### Next Steps

--- `next-steps.md` - The next steps for the project.

### Testing output

```
> sureify-coffee-pricing@1.0.0 test /sureify
> jest

 PASS  test/index.test.ts
  Coffee pricing
    ✓ small, no creamer, no sweetener -> $1 (2 ms)
    ✓ large, non-dairy creamer, sugar alternative -> $3
    ✓ medium, dairy creamer, sugar -> $1.95 (1 ms)
    ✓ combination {"size":"Small","creamer":"Non-Dairy","sweetener":"Sugar"} -> $1.70
    ✓ combination {"size":"Large","creamer":"None","sweetener":"Sugar"} -> $2.20
    ✓ combination {"size":"Medium","creamer":"None","sweetener":"None"} -> $1.50 (1 ms)
    ✓ combination {"size":"Large","creamer":"None","sweetener":"None"} -> $2
    ✓ small, invalid creamer, no sweetener -> throws (4 ms)
    ✓ invalid size -> throws
    ✓ invalid sweetener -> throws (1 ms)
    ✓ missing property -> throws
    ✓ wrong types -> throws (1 ms)

Test Suites: 1 passed, 1 total
Tests:       12 passed, 12 total
Snapshots:   0 total
Time:        0.299 s, estimated 1 s
Ran all test suites.
```
