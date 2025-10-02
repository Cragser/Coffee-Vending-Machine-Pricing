# Next Steps

This is a forward-looking list of improvements and enhancements. Items are additive and can be prioritized independently.

- Observability
  - Integrate Sentry to catch function errors at boundaries (e.g., `calculateCoffeePriceFormatted` and domain option constructors). Attach sanitized input context, release, and environment; upload source maps for readable stack traces.
  - Add lightweight metrics (OpenTelemetry or custom) to track calls, error rate, and execution time for pricing functions.
  - Introduce structured logging (e.g., pino) with log levels and correlation IDs.

- Testing & Quality
  - Add formatter edge tests (`$2.05`, `$0`, large values) via a focused unit test for `formatUsdFromCents`.
  - Property-based tests to randomly generate valid/invalid orders and assert invariants.
  - Enforce coverage thresholds and report in CI.
  - Mutation testing (e.g., Stryker) to harden critical pricing/validation logic.

- Linting & Types
  - Enable type-aware ESLint in CI (`parserOptions.project`) and adopt additional `@typescript-eslint` rules requiring type info.
  - Pre-commit hooks (Husky) for `lint`, `test`, and `format` to keep main clean.

- CI/CD & Release
  - GitHub Actions workflow: install, lint, type-check, build, test, coverage upload.
  - Semantic release via Changesets; publish ESM + CJS with `exports` map and `types` field.
  - Automated changelog and release notes.

- API & Packaging
  - Stabilize the public surface under `src/index.ts` (service exports + domain types).
  - Generate API docs with TypeDoc and publish to `docs/`.

- Features
  - Additional options (e.g., flavor, extra shots) and corresponding pricing rules.
  - Promotions/discounts and a rule engine for combinable offers.
  - Multi-currency and locale-aware formatting; externalize prices/exchange rates.

- Security & Validation
  - Harden input sanitation and error classification; avoid leaking raw inputs in logs.
  - Consider custom error types for different failure modes (validation vs. pricing config).

- Performance
  - Micro-benchmarks to validate constant-time lookups and formatting; budget guardrails.
  - Consider caching derived results if inputs expand in future.

- Developer Experience
  - Add a simple CLI for local pricing checks.
  - Normalize documentation structure and naming, and expand usage examples.

## Sentry Integration Notes (Future Goal)

- Library: `@sentry/node` (or platform-specific SDK).
- Hook points:
  - Service layer (`src/services/coffee-vending-machine.service.ts`) to capture thrown validation errors with minimal PII.
  - Top-level consumers (e.g., CLI/API) for unhandled rejections.
- Include release, environment, and source maps for accurate stack traces.
- Respect privacy: scrub or hash input values if necessary; avoid persisting sensitive data.

