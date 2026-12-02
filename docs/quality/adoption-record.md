# Adoption record

- Repository: `fitchmultz/pi-ask-question`
- Adopted standard: [Strict Oxlint and Oxfmt Engineering Standard v5.8](https://fitchhub.com/standards/oxlint-oxfmt/v5.8.md)
- Supported runtimes: Node.js 24.22.3 (24.x) or 26.13.1 and later. The development lockfile uses Pi and Pi TUI 1.7.0; CI separately qualifies the current official and maintained fork hosts.
- Package manager: npm 12 (`packageManager: npm@12.2.0`)

## Toolchain

| Tool                             | Locked version   |
| -------------------------------- | ---------------- |
| Oxlint                           | 1.96.0           |
| tsrs (Oxlint type-aware backend) | 7.1.0-beta.tsrs8 |
| Oxfmt                            | 0.81.0           |
| TypeScript (canonical compiler)  | 7.0.2            |

## Configuration and coverage

- [`.oxlintrc.json`](../../.oxlintrc.json) applies Appendix A. `extensions/**/*.ts` uses the production profile; `tests/*.test.ts` and `tests/model-endpoint.ts` use the test profile. Suites use the Section 6.4 aliased `node:test` registration mapping; the allowance is scoped to suite files.
- [`tsconfig.json`](../../tsconfig.json) checks both profiles against ES2025 with NodeNext and enforces syntax supported by Node's TypeScript stripping. There is no maintained JavaScript or handwritten declaration project.
- [`.oxfmtrc.json`](../../.oxfmtrc.json) assigns Oxfmt ownership of supported maintained files. There are no generated or vendored TypeScript files or generator freshness checks. npm owns the lockfile.
- [Quality exceptions](quality-exceptions.md) cover only the documented mutation and type boundaries.

## Acceptance

Run `npm run check` (`npm run check:compat` invokes the same checks). It runs `npm run lint`, `npm test`, `npm run typecheck`, `npm run format:check`, and `npm pack --dry-run`.

The [v5.8 upgrade pull request](https://github.com/fitchmultz/pi-ask-question/pulls?q=is%3Apr+head%3Achore%2Foxlint-oxfmt-v5-8) records the integrated revision and local command results, including Oxlint's `--print-config` and `--debug=files` and the compiler's `--listFilesOnly`. Hosted results are tracked by the [Pi compatibility workflow](../../.github/workflows/pi-compatibility.yml) on that revision.
