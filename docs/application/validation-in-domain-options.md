# Why Validation Lives in `dist/domain/options/` (SOLID Justification)

This library enforces domain invariants at the value-object level under `src/domain/options/` (compiled to `dist/domain/options/`). Option classes (`Size`, `Creamer`, `Sweetener`) validate input in their constructors using the corresponding Zod schemas. This section explains why this is the preferred strategy through the lens of SOLID principles, and why alternatives were not chosen.

## SOLID Alignment

- Single Responsibility (SRP)
  - Each option type owns exactly one reason to change: its allowed values and related validation. Pricing and order composition never deal with invalid option states.
- Open/Closed (OCP)
  - Adding a new option or new allowed value is an extension (adjust the enum/schema and, where applicable, pricing tables) without rewriting unrelated logic. Validation stays localized to the option module.
- Liskov Substitution (LSP)
  - Anywhere a `Size`, `Creamer`, or `Sweetener` is expected, any instance constructed via its schema is safe to substitute. Invariants are guaranteed at construction, preventing invalid states from leaking into higher-level modules.
- Interface Segregation (ISP)
  - Consumers depend on tiny, stable surfaces (`value` and the inferred types). They are not forced to know about Zod, decorators, or framework-specific validation details.
- Dependency Inversion (DIP)
  - High-level modules (`domain/order`, `domain/pricing`) depend on the option abstractions, not the concrete validation mechanism. If we ever swap Zod for another validator, changes are confined to `domain/options`.

## Why Not Other Strategies

- TypeScript types only (no runtime validation)
  - Types are erased at runtime. Inputs from IO (APIs, CLIs, tests) can violate invariants. Value-object construction with runtime parsing ensures safety everywhere.
- Centralized, top-level validation only (e.g., only validating `CoffeeInput`)
  - We compose `CoffeeInputSchema` from option schemas, but validation must also exist where values are created. Otherwise, alternate code paths could construct invalid options and bypass the aggregate validator.
- Scattered in-line checks at call sites
  - Duplicates logic and error semantics, violates SRP/DRY, and increases the chance of drift. Centralizing in value objects yields one source of truth and consistent errors.
- UI/API-boundary-only validation
  - The domain can be constructed in tests, scripts, or other services. Invariants should be enforced closest to the data’s source of truth (the option classes) to remain correct across all entry points.
- ORM/Database constraints
  - Those protect persistence, not in-memory computations or transient states involved in pricing. Domain logic runs before persistence.
- Decorator-based or framework-tied validators
  - Increase coupling to frameworks and runtime metadata. Zod provides framework-agnostic, tree-shakable schemas with strong type inference that keeps the domain portable.

## Practical Effects

- Fail fast: `new Size(value)` throws immediately on invalid input via `SizeSchema.parse`.
- Consistency: `CoffeeInputSchema` is built from `SizeSchema`, `CreamerSchema`, and `SweetenerSchema`, avoiding duplicated rules.
- Extensibility: Adding a new option (e.g., `Flavor`) means adding `domain/options/flavor.ts`, updating pricing if needed, and composing it in `CoffeeInputSchema`—no cross-cutting rewrites.

## Where It Lives

- Source: `src/domain/options/*.ts:1`
- Distribution: `dist/domain/options/*.js:1`

This placement ensures consumers of the built package get the same invariant guarantees at runtime, regardless of where or how options are instantiated.

